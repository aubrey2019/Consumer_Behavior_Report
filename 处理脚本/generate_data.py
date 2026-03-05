import pandas as pd
import json

df = pd.read_excel('../消费记账汇总_已清洗.xlsx')

# 提取年月
df['年月'] = df['日期'].str[:7]
df['年份'] = df['日期'].str[:4]

# 月度汇总
monthly = df.groupby('年月').agg({'金额': ['sum', 'count']}).reset_index()
monthly.columns = ['月份', '金额', '笔数']

# 年度汇总  
yearly = df.groupby('年份').agg({'金额': ['sum', 'count']}).reset_index()
yearly.columns = ['年份', '金额', '笔数']

# 类别汇总
categories = df.groupby('类别').agg({'金额': ['sum', 'count']}).reset_index()
categories.columns = ['类别', '金额', '笔数']
categories = categories.sort_values('金额', ascending=False)

# 生成数据
data = {
    'total_amount': float(df['金额'].sum()),
    'total_count': len(df),
    'avg_per_trans': round(float(df['金额'].mean()), 2),
    'median': float(df['金额'].median()),
    'monthly': monthly.to_dict('records'),
    'yearly': yearly.to_dict('records'),
    'categories': categories.to_dict('records')
}

# 保存为JSON
with open('../data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('数据JSON已生成')
print(f"总支出: ¥{data['total_amount']:,.2f}")
print(f"总笔数: {data['total_count']}")
