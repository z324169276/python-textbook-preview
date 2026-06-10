# -*- coding: utf-8 -*-
"""
第 11 周示例代码：元组特性与班级图书管理系统设计
"""

def lesson1():
    """第1课时：元组保存编号"""
    book_id = ("B001",)
    book_info = ("B001", "Python 入门", "编程")
    print(book_info[0], book_info[1])


def lesson2():
    """第2课时：图书数据结构"""
    book = {"id": ("B001",), "name": "Python 入门", "status": "在馆"}
    print(book["id"][0], book["name"], book["status"])


def lesson3():
    """第3课时：图书菜单"""
    def show_menu():
        print("1. 查看图书")
        print("2. 添加图书")
        print("3. 借阅图书")
        print("4. 归还图书")
        print("0. 退出")


def lesson4():
    """第4课时：借阅状态判断"""
    book = {"id": ("B001",), "name": "Python 入门", "status": "在馆"}
    if book["status"] == "在馆":
        book["status"] = "借出"
        print("借阅成功")
    else:
        print("该书已借出")
    print(book)


if __name__ == '__main__':
    lesson1()
