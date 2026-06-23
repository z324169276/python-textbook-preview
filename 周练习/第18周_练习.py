# === 教材对齐优化说明 ===
# 周次：第 18 周
# 教材：第6单元 操作文件系统（6.4 单元拓展）
# 情境：班级通讯录管理系统综合应用
# 任务：完成班级通讯录管理系统，进行代码走查、展示和期末综合评价。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：完整项目代码、测试用例表、展示截图、个人复盘。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第18周练习：班级通讯录管理系统

任务：
1. 综合使用文件读写、列表、字典、函数和异常处理。
2. 完成添加、查看、查询、保存功能。
3. 作为期末综合项目进行展示。
"""


from pathlib import Path


CONTACT_FILE = Path("class_contacts.txt")
contacts = []


def load_contacts():
    contacts.clear()
    if not CONTACT_FILE.exists():
        return
    try:
        with open(CONTACT_FILE, "r", encoding="utf-8") as file:
            for line in file:
                parts = line.strip().split(",")
                if len(parts) == 3:
                    contacts.append({"name": parts[0], "phone": parts[1], "group": parts[2]})
    except OSError as error:
        print("读取文件失败：", error)


def save_contacts():
    try:
        with open(CONTACT_FILE, "w", encoding="utf-8") as file:
            for contact in contacts:
                file.write(f"{contact['name']},{contact['phone']},{contact['group']}\n")
        print("通讯录已保存")
    except OSError as error:
        print("保存文件失败：", error)


def add_contact():
    name = input("姓名：")
    phone = input("电话：")
    group = input("分组：")
    contacts.append({"name": name, "phone": phone, "group": group})
    print("联系人已添加")


def show_contacts():
    if not contacts:
        print("暂无联系人")
        return
    for index, contact in enumerate(contacts, start=1):
        print(f"{index}. {contact['name']}，{contact['phone']}，{contact['group']}")


def search_contact():
    keyword = input("请输入姓名关键词：")
    found = False
    for contact in contacts:
        if keyword in contact["name"]:
            print(f"{contact['name']}，{contact['phone']}，{contact['group']}")
            found = True
    if not found:
        print("未找到联系人")


def main():
    load_contacts()
    while True:
        print("\n=== 班级通讯录管理系统 ===")
        print("1. 添加联系人")
        print("2. 查看联系人")
        print("3. 查询联系人")
        print("4. 保存通讯录")
        print("0. 退出")
        choice = input("请选择：")

        if choice == "1":
            add_contact()
        elif choice == "2":
            show_contacts()
        elif choice == "3":
            search_contact()
        elif choice == "4":
            save_contacts()
        elif choice == "0":
            save_contacts()
            print("系统已退出")
            break
        else:
            print("输入有误，请重新选择")


if __name__ == "__main__":
    main()
