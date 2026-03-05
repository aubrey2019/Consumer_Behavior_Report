import pandas as pd
import glob
import os

# 获取当前目录
current_dir = os.path.dirname(os.path.abspath(__file__))

# 找到所有鲨鱼记账明细的CSV文件
csv_files = glob.glob(os.path.join(current_dir, "鲨鱼记账明细*.csv"))

print(f"找到 {len(csv_files)} 个CSV文件:")
for f in csv_files:
    print(f"  - {os.path.basename(f)}")

# 读取并合并所有CSV文件
all_data = []
for file in csv_files:
    df = pd.read_csv(file, sep='\t', encoding='utf-16')
    all_data.append(df)
    print(f"读取 {os.path.basename(file)}: {len(df)} 条记录")

# 合并所有数据
merged_df = pd.concat(all_data, ignore_index=True)

# 去除可能的重复行
merged_df = merged_df.drop_duplicates()

# 按日期排序
merged_df = merged_df.sort_values(by='日期')

# 重置索引
merged_df = merged_df.reset_index(drop=True)

print(f"\n合并完成！总共 {len(merged_df)} 条记录（已去重并按日期排序）")

# 保存为Excel文件
output_file = os.path.join(current_dir, "消费记账汇总.xlsx")
merged_df.to_excel(output_file, index=False, engine='openpyxl')

print(f"\n已保存到: {output_file}")
