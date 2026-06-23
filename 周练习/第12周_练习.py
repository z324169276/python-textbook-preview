# === 教材对齐优化说明 ===
# 周次：第 12 周
# 教材：第4-5单元衔接（4.5 单元拓展后半；5.1 函数的定义与调用）
# 情境：图书管理系统函数化重构
# 任务：完成图书管理系统展示，并将重复功能改写为函数。
# 要求：先运行原程序，再完成输入校验、测试记录和 1 项拓展改进。
# 证据：重构前后代码对比、函数调用关系图、项目验收截图。
# === 原练习代码 ===
# -*- coding: utf-8 -*-
"""
第12周练习：将图书管理系统重复功能改写为函数

任务：
1. 使用函数封装添加、显示、查询功能。
2. 明确每个函数只完成一个主要任务。
3. 为后续项目开发打基础。
"""


books = []


def add_book(name, author, category):
    book = {"name": name, "author": author, "category": category}
    books.append(book)


def print_book(book, index):
    print(f"{index}. {book['name']} - {book['author']} - {book['category']}")


def show_books():
    if not books:
        print("暂无图书")
        return
    for index, book in enumerate(books, start=1):
        print_book(book, index)


def find_book(keyword):
    for book in books:
        if keyword in book["name"]:
            return book
    return None


def main():
    add_book("Python 入门", "张老师", "编程")
    add_book("职业素养", "李老师", "素养")
    show_books()

    keyword = input("请输入要查询的书名关键词：")
    result = find_book(keyword)
    if result:
        print("查询结果：")
        print_book(result, 1)
    else:
        print("未找到图书")


if __name__ == "__main__":
    main()
