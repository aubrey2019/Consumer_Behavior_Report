import pandas as pd
import numpy as np
from datetime import datetime
import os

# 读取数据
current_dir = os.path.dirname(os.path.abspath(__file__))
df = pd.read_excel(os.path.join(current_dir, '消费记账汇总.xlsx'))

print(f"原始数据: {len(df)} 条记录")

# ==================== 第一步：统一类别 ====================
print("\n=== 第一步：统一相同备注的类别 ===")

# 定义类别统一规则（备注 -> 统一类别）
category_rules = {
    # 房租统一到住房
    '房租': '住房',
    '电费': '住房',
    
    # 服饰相关
    '内裤': '服饰',
    '一次性内裤': '服饰',
    '袜子': '服饰',
    '拖鞋': '服饰',
    '衣服': '服饰',
    '裤子': '服饰',
    '雨衣': '服饰',
    '耳罩': '服饰',
    
    # 日用相关
    '洗衣服': '日用',
    '洗鞋': '日用',
    '充电宝': '数码',
    '电池': '日用',
    '头盔': '日用',
    '矿泉水': '餐饮',
    '眼镜布': '日用',
    '打印': '日用',
    '面霜': '美容',
    '学生证': '日用',
    
    # 餐饮相关
    '奶茶': '餐饮',
    '巧克力': '餐饮',
    '卤蛋': '餐饮',
    '椰子': '水果',
    '哈密瓜': '水果',
    '水果': '水果',
    '果汁': '餐饮',
    '鸡蛋': '蔬菜',
    '牛奶': '餐饮',
    '早餐奶': '餐饮',
    '酸奶': '餐饮',
    '蛋糕': '餐饮',
    '鱼子酱': '餐饮',
    '牛肉串': '餐饮',
    '牛肉饭': '餐饮',
    '龙虾饭': '餐饮',
    '粤菜': '餐饮',
    '日料': '餐饮',
    '烤串': '餐饮',
    'taco': '餐饮',
    
    # 交通相关
    '机票': '旅行',
    '北京机票': '旅行',
    '租车': '旅行',
    '单车': '交通',
    '电动车充电': '交通',
    
    # 居家相关
    'iCloud': '通讯',
    '修车': '维修',
    '电动车': '交通',
    
    # 娱乐社交相关
    '酒吧': '餐饮',
    '桌游': '娱乐',
    '麻将': '娱乐',
    'spa': '美容',
    '按摩': '美容',
    
    # 旅行相关
    '酒店': '旅行',
    '成都酒店': '旅行',
    '环球影城': '旅行',
    '机场贵宾厅': '旅行',
    '存包': '旅行',
    '泰铢': '旅行',
    '越南盾': '旅行',
    
    # 其他
    '快递': '日用',
    '快递费': '日用',
    '礼物': '礼物',
    '科学上网': '通讯',
    '宴请': '餐饮',
    '过年人情债': '礼金',
    '左旋': '医疗',
}

# 应用类别统一规则
changes_count = 0
for remark, target_cat in category_rules.items():
    mask = df['备注'] == remark
    if mask.any():
        old_cats = df.loc[mask, '类别'].unique()
        if len(old_cats) > 1 or (len(old_cats) == 1 and old_cats[0] != target_cat):
            changed = (df.loc[mask, '类别'] != target_cat).sum()
            if changed > 0:
                print(f"  {remark}: {old_cats} -> {target_cat} ({changed}条)")
                changes_count += changed
        df.loc[mask, '类别'] = target_cat

print(f"类别统一完成，共修改 {changes_count} 条记录")

# ==================== 第二步：房租分摊 ====================
print("\n=== 第二步：房租按月分摊 ===")

# 找出所有房租记录
rent_mask = df['备注'] == '房租'
rent_records = df[rent_mask].copy()
print(f"找到 {len(rent_records)} 条房租记录")

# 解析日期
def parse_date(date_str):
    """将中文日期字符串解析为datetime对象"""
    try:
        return datetime.strptime(date_str, '%Y年%m月%d日')
    except:
        return None

def format_date(dt, day=15):
    """将datetime对象格式化为中文日期字符串"""
    return f"{dt.year}年{dt.month:02d}月{day:02d}日"

# 删除原有房租记录
df = df[~rent_mask].copy()

# 创建新的房租记录
new_rent_records = []

rent_records = rent_records.sort_values('日期').reset_index(drop=True)

for idx, row in rent_records.iterrows():
    date_str = row['日期']
    amount = row['金额']
    dt = parse_date(date_str)
    
    if dt is None:
        continue
    
    # 2021年12月 -> 分摊到10、11、12月
    if dt.year == 2021 and dt.month == 12:
        months = [10, 11, 12]
        monthly_amount = amount / len(months)
        for m in months:
            new_rent_records.append({
                '日期': f"2021年{m:02d}月15日",
                '收支类型': row['收支类型'],
                '类别': '住房',
                '金额': round(monthly_amount, 2),
                '备注': '房租'
            })
        print(f"  2021年12月 {amount} -> 分摊到10-12月，每月{monthly_amount:.2f}")
    
    # 2022年12月 -> 分摊到1-12月
    elif dt.year == 2022 and dt.month == 12:
        months = list(range(1, 13))
        monthly_amount = amount / len(months)
        for m in months:
            new_rent_records.append({
                '日期': f"2022年{m:02d}月15日",
                '收支类型': row['收支类型'],
                '类别': '住房',
                '金额': round(monthly_amount, 2),
                '备注': '房租'
            })
        print(f"  2022年12月 {amount} -> 分摊到1-12月，每月{monthly_amount:.2f}")
    
    # 2023年1月开始，分摊到当前记录到下一条记录的月份
    else:
        # 找下一条房租记录
        next_idx = idx + 1
        if next_idx < len(rent_records):
            next_dt = parse_date(rent_records.iloc[next_idx]['日期'])
            if next_dt:
                # 计算需要分摊的月份（从当前月到下一条记录的上一个月）
                months = []
                current = datetime(dt.year, dt.month, 1)
                end = datetime(next_dt.year, next_dt.month, 1)
                while current < end:
                    months.append((current.year, current.month))
                    if current.month == 12:
                        current = datetime(current.year + 1, 1, 1)
                    else:
                        current = datetime(current.year, current.month + 1, 1)
                
                if months:
                    monthly_amount = amount / len(months)
                    for y, m in months:
                        new_rent_records.append({
                            '日期': f"{y}年{m:02d}月15日",
                            '收支类型': row['收支类型'],
                            '类别': '住房',
                            '金额': round(monthly_amount, 2),
                            '备注': '房租'
                        })
                    print(f"  {date_str} {amount} -> 分摊到{months[0][0]}年{months[0][1]}月-{months[-1][0]}年{months[-1][1]}月，每月{monthly_amount:.2f}")
        else:
            # 最后一条记录，保持原样或分摊3个月
            months = []
            for i in range(3):
                m = dt.month + i
                y = dt.year
                if m > 12:
                    m -= 12
                    y += 1
                months.append((y, m))
            monthly_amount = amount / len(months)
            for y, m in months:
                new_rent_records.append({
                    '日期': f"{y}年{m:02d}月15日",
                    '收支类型': row['收支类型'],
                    '类别': '住房',
                    '金额': round(monthly_amount, 2),
                    '备注': '房租'
                })
            print(f"  {date_str} {amount} (最后一条) -> 分摊到{months[0][0]}年{months[0][1]}月-{months[-1][0]}年{months[-1][1]}月，每月{monthly_amount:.2f}")

# 添加新的房租记录
new_rent_df = pd.DataFrame(new_rent_records)
df = pd.concat([df, new_rent_df], ignore_index=True)
print(f"房租分摊完成，新增 {len(new_rent_records)} 条记录")

# ==================== 第三步：旅行开销月份调整 ====================
print("\n=== 第三步：旅行开销月份调整 ===")

# 定义旅行关键词和目标月份
travel_mappings = [
    # 澳大利亚 -> 202502
    (['澳大利亚', '澳洲', 'Perth', '新加坡电话卡', '澳元', '单房差', '观星'], '2025年02月'),
    # 摩洛哥 -> 202503 (包含同期香港)
    (['摩洛哥', '香港机酒', 'hk开销'], '2025年03月'),
    # 英国、爱尔兰 -> 202510
    (['英国', '爱尔兰'], '2025年10月'),
    # 北海道/日本国庆 -> 202410
    (['日本国庆', '日本酒店', '日本无人机', '日元'], '2024年10月'),
    # 土耳其 -> 202408 (排除土耳其肉卷这种餐饮)
    (['土耳其机票', '土耳其内陆', '土耳其电话卡', '土耳其签证', '土耳其租车', '土耳其吃喝'], '2024年08月'),
    # 马来西亚 -> 202312
    (['马来红树林', '马币', '滑翔伞'], '2023年12月'),
    # 普吉岛 -> 202305
    (['普吉岛', '泰国旅行装备'], '2023年05月'),
    # 韩国 -> 202310
    (['首尔', '韩国签证', '釜山'], '2023年10月'),
    # 越南 -> 202309
    (['越南', '胡志明'], '2023年09月'),
    # 曼谷、三亚 -> 202602
    (['曼谷', '三亚', '泰铢兑换', '泰国电话卡', '但嫩沙多', '暹罗古城'], '2026年02月'),
]

for keywords, target_month in travel_mappings:
    for kw in keywords:
        mask = df['备注'].str.contains(kw, na=False)
        if mask.any():
            for idx in df[mask].index:
                old_date = df.loc[idx, '日期']
                # 保留原来的日期（日），只改变年月
                try:
                    old_day = old_date[-3:-1]  # 提取日
                    new_date = f"{target_month}{old_day}日"
                    df.loc[idx, '日期'] = new_date
                    print(f"  {kw}: {old_date} -> {new_date} ({df.loc[idx, '备注']})")
                except:
                    pass

# 特殊处理：2023年4月的泰铢也归到普吉岛(202305)
mask = (df['备注'] == '泰铢') & (df['日期'].str.contains('2023年04月', na=False))
for idx in df[mask].index:
    old_date = df.loc[idx, '日期']
    df.loc[idx, '日期'] = '2023年05月15日'
    print(f"  泰铢(普吉岛): {old_date} -> 2023年05月15日")

print("\n旅行开销月份调整完成")

# ==================== 最终整理 ====================
print("\n=== 最终整理 ===")

# 按日期排序
df = df.sort_values(by='日期').reset_index(drop=True)

# 保存结果
output_file = os.path.join(current_dir, '消费记账汇总_已清洗.xlsx')
df.to_excel(output_file, index=False, engine='openpyxl')

print(f"\n清洗完成！共 {len(df)} 条记录")
print(f"已保存到: {output_file}")

# 显示清洗后的类别统计
print("\n=== 清洗后类别统计 ===")
print(df['类别'].value_counts().to_string())
