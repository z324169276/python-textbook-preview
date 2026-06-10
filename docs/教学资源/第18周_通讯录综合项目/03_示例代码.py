# -*- coding: utf-8 -*-
"""
第 18 周示例代码：班级通讯录管理系统综合项目
"""

def lesson1():
    """第1课时：加载通讯录"""
    contacts = []
    def load_contacts():
        contacts.clear()
        try:
            with open("class_contacts.txt", "r", encoding="utf-8") as file:
                for line in file:
                    parts = line.strip().split(",")
                    if len(parts) == 3:
                        contacts.append({"name": parts[0], "phone": parts[1], "group": parts[2]})
        except FileNotFoundError:
            pass


def lesson2():
    """第2课时：添加与显示"""
    def add_contact():
        name = input("姓名：")
        phone = input("电话：")
        group = input("分组：")
        contacts.append({"name": name, "phone": phone, "group": group})
    def show_contacts():
        for contact in contacts:
            print(contact["name"], contact["phone"], contact["group"])


def lesson3():
    """第3课时：查询与保存"""
    def search_contact():
        keyword = input("姓名关键词：")
        for contact in contacts:
            if keyword in contact["name"]:
                print(contact)
    def save_contacts():
        with open("class_contacts.txt", "w", encoding="utf-8") as file:
            for c in contacts:
                file.write(f"{c['name']},{c['phone']},{c['group']}\\n")


def lesson4():
    """第4课时：系统菜单"""
    load_contacts()
    while True:
        print("1. 添加 2. 查看 3. 查询 4. 保存 0. 退出")
        choice = input("请选择：")
        if choice == "1": add_contact()
        elif choice == "2": show_contacts()
        elif choice == "3": search_contact()
        elif choice == "4": save_contacts()
        elif choice == "0":
            save_contacts()
            break


if __name__ == '__main__':
    lesson1()
