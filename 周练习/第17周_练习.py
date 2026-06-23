# === 教材对齐优化说明 ===
# 周次：第 17 周
# 教材：第6单元 操作文件系统（6.2 文件写入；6.3 文件与目录管理）
# 情境：通讯录新增、保存、备份与目录管理
# 任务：完成通讯录新增、保存、备份和目录管理练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：保存前后文件对比、备份目录截图、文件覆盖风险说明。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第17周练习：通讯录新增、保存、备份和目录管理

任务：
1. 使用 write() 或 writelines() 保存通讯录。
2. 创建备份目录。
3. 将通讯录文件备份到指定目录。
"""


from pathlib import Path
import shutil


CONTACT_FILE = Path("contacts_week17.txt")
BACKUP_DIR = Path("backup")


def add_contact():
    name = input("姓名：")
    phone = input("电话：")
    with open(CONTACT_FILE, "a", encoding="utf-8") as file:
        file.write(f"{name},{phone}\n")
    print("联系人已保存")


def show_contacts():
    if not CONTACT_FILE.exists():
        print("暂无通讯录文件")
        return
    with open(CONTACT_FILE, "r", encoding="utf-8") as file:
        for line in file:
            name, phone = line.strip().split(",")
            print(f"姓名：{name}，电话：{phone}")


def backup_contacts():
    BACKUP_DIR.mkdir(exist_ok=True)
    if CONTACT_FILE.exists():
        target = BACKUP_DIR / CONTACT_FILE.name
        shutil.copy2(CONTACT_FILE, target)
        print("已备份到：", target)
    else:
        print("没有可备份的通讯录文件")


def main():
    add_contact()
    show_contacts()
    backup_contacts()


if __name__ == "__main__":
    main()
