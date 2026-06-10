# -*- coding: utf-8 -*-
"""
第 09 周示例代码：列表操作与字典入门
"""

def lesson1():
    """第1课时：列表增删改查"""
    books = []
    books.append("Python 入门")
    books.append("职业素养")
    books[0] = "Python 程序设计"
    removed = books.pop(1)
    print(books, "删除：", removed)


def lesson2():
    """第2课时：字典表示一本书"""
    book = {"name": "Python 入门", "author": "张老师", "category": "编程"}
    print(book["name"])
    book["publisher"] = "教育出版社"
    print(book)


def lesson3():
    """第3课时：列表保存字典"""
    books = []
    book = {"name": input("书名："), "author": input("作者："), "category": input("分类：")}
    books.append(book)
    for index, book in enumerate(books, start=1):
        print(index, book["name"], book["author"], book["category"])


def lesson4():
    """第4课时：按序号修改"""
    index = int(input("请输入图书序号：")) - 1
    if 0 <= index < len(books):
        books[index]["name"] = input("新书名：")
        print("修改完成")
    else:
        print("序号无效")


if __name__ == '__main__':
    lesson1()
