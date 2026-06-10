# -*- coding: utf-8 -*-
"""
第 16 周示例代码：文件打开、关闭与读取
"""

def lesson1():
    """第1课时：写入示例文件"""
    with open("contacts_demo.txt", "w", encoding="utf-8") as file:
        file.write("张三,13800000001\\n")
        file.write("李四,13800000002\\n")


def lesson2():
    """第2课时：read() 读取"""
    with open("contacts_demo.txt", "r", encoding="utf-8") as file:
        content = file.read()
    print(content)


def lesson3():
    """第3课时：readlines() 按行读取"""
    with open("contacts_demo.txt", "r", encoding="utf-8") as file:
        lines = file.readlines()
    for line in lines:
        print(line.strip())


def lesson4():
    """第4课时：拆分通讯录"""
    with open("contacts_demo.txt", "r", encoding="utf-8") as file:
        for line in file:
            name, phone = line.strip().split(",")
            print(f"姓名：{name}，电话：{phone}")


if __name__ == '__main__':
    lesson1()
