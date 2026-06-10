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
