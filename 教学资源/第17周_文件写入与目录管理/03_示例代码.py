# -*- coding: utf-8 -*-
"""
第 17 周示例代码：文件写入与目录管理
"""

def lesson1():
    """第1课时：追加联系人"""
    with open("contacts.txt", "a", encoding="utf-8") as file:
        name = input("姓名：")
        phone = input("电话：")
        file.write(f"{name},{phone}\\n")


def lesson2():
    """第2课时：显示联系人"""
    with open("contacts.txt", "r", encoding="utf-8") as file:
        for line in file:
            name, phone = line.strip().split(",")
            print(name, phone)


def lesson3():
    """第3课时：创建备份目录"""
    from pathlib import Path
    backup_dir = Path("backup")
    backup_dir.mkdir(exist_ok=True)
    print("备份目录：", backup_dir)


def lesson4():
    """第4课时：复制备份文件"""
    from pathlib import Path
    import shutil
    contact_file = Path("contacts.txt")
    backup_dir = Path("backup")
    backup_dir.mkdir(exist_ok=True)
    if contact_file.exists():
        shutil.copy2(contact_file, backup_dir / contact_file.name)
        print("备份完成")


if __name__ == '__main__':
    lesson1()
