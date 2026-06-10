# -*- coding: utf-8 -*-
"""
第 12 周示例代码：图书管理系统验收与函数定义调用
"""

def lesson1():
    """第1课时：定义和调用函数"""
    def say_hello():
        print("你好，Python")
    say_hello()


def lesson2():
    """第2课时：显示图书函数"""
    books = [{"name": "Python 入门", "status": "在馆"}]
    def show_books():
        for book in books:
            print(book["name"], book["status"])
    show_books()


def lesson3():
    """第3课时：添加和查询函数"""
    books = []
    def add_book(name, category):
        books.append({"name": name, "category": category})
    def find_book(keyword):
        for book in books:
            if keyword in book["name"]:
                return book
        return None


def lesson4():
    """第4课时：菜单调用函数"""
    def show_menu():
        print("1. 添加图书  2. 显示图书  0. 退出")
    while True:
        show_menu()
        choice = input("请选择：")
        if choice == "0":
            break
        elif choice == "1":
            add_book(input("书名："), input("分类："))
        elif choice == "2":
            show_books()


if __name__ == '__main__':
    lesson1()
