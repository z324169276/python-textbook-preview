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
