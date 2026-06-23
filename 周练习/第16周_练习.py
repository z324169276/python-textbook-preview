# === 教材对齐优化说明 ===
# 周次：第 16 周
# 教材：第6单元 操作文件系统（6.1 文件的打开和关闭；6.2 文件读取）
# 情境：班级通讯录文本数据读取
# 任务：读取班级通讯录文本文件，完成按行读取和信息显示练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：通讯录测试文件、读取结果截图、编码问题排查说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第16周练习：读取班级通讯录文本文件

任务：
1. 使用 with open() 打开文件。
2. 练习 read()、readline()、readlines()。
3. 完成按行读取和信息显示。
"""


CONTACT_FILE = "contacts_week16.txt"


def prepare_sample_file():
    sample = [
        "张三,13800000001\n",
        "李四,13800000002\n",
        "王五,13800000003\n",
    ]
    with open(CONTACT_FILE, "w", encoding="utf-8") as file:
        file.writelines(sample)


def read_all():
    with open(CONTACT_FILE, "r", encoding="utf-8") as file:
        content = file.read()
    print("read() 读取结果：")
    print(content)


def read_by_lines():
    with open(CONTACT_FILE, "r", encoding="utf-8") as file:
        lines = file.readlines()
    print("readlines() 读取结果：")
    for line in lines:
        name, phone = line.strip().split(",")
        print(f"姓名：{name}，电话：{phone}")


def main():
    prepare_sample_file()
    read_all()
    read_by_lines()


if __name__ == "__main__":
    main()
