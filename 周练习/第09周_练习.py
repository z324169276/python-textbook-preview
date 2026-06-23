# === 教材对齐优化说明 ===
# 周次：第 09 周
# 教材：第4单元 应用数据容器（4.1 列表的应用；4.2 字典的操作入门）
# 情境：班级图书基础信息管理
# 任务：完成图书信息的添加、删除、修改和查询练习。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：图书数据结构说明、增删改查运行截图、错误排查记录。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第09周练习：图书信息添加、删除、修改、查询

任务：
1. 使用列表保存多本图书。
2. 使用字典保存一本图书的信息。
3. 完成基础增删改查。
"""


books = []


def add_book():
    book = {
        "name": input("书名："),
        "author": input("作者："),
        "category": input("分类：")
    }
    books.append(book)
    print("图书已添加")


def show_books():
    if not books:
        print("暂无图书")
        return
    for index, book in enumerate(books, start=1):
        print(f"{index}. {book['name']} - {book['author']} - {book['category']}")


def update_book():
    show_books()
    index = int(input("请输入要修改的序号：")) - 1
    if 0 <= index < len(books):
        books[index]["name"] = input("新书名：")
        books[index]["author"] = input("新作者：")
        books[index]["category"] = input("新分类：")
        print("修改完成")
    else:
        print("序号无效")


def delete_book():
    show_books()
    index = int(input("请输入要删除的序号：")) - 1
    if 0 <= index < len(books):
        removed = books.pop(index)
        print("已删除：", removed["name"])
    else:
        print("序号无效")


def main():
    while True:
        print("\n1. 添加  2. 显示  3. 修改  4. 删除  0. 退出")
        choice = input("请选择：")
        if choice == "1":
            add_book()
        elif choice == "2":
            show_books()
        elif choice == "3":
            update_book()
        elif choice == "4":
            delete_book()
        elif choice == "0":
            break
        else:
            print("输入有误")


if __name__ == "__main__":
    main()
