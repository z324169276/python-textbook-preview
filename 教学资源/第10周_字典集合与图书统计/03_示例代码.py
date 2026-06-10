# -*- coding: utf-8 -*-
"""
第 10 周示例代码：字典操作与集合运用
"""

def lesson1():
    """第1课时：字典遍历"""
    book = {"name": "Python 入门", "author": "张老师", "category": "编程"}
    for key, value in book.items():
        print(key, value)


def lesson2():
    """第2课时：集合去重"""
    books = [{"name": "Python 入门", "category": "编程"}, {"name": "职业素养", "category": "素养"}, {"name": "Python 项目", "category": "编程"}]
    categories = set()
    for book in books:
        categories.add(book["category"])
    print(categories)


def lesson3():
    """第3课时：分类统计"""
    result = {}
    for book in books:
        category = book["category"]
        result[category] = result.get(category, 0) + 1
    for category, count in result.items():
        print(category, count)


def lesson4():
    """第4课时：关键词检索"""
    keyword = input("书名关键词：")
    found = False
    for book in books:
        if keyword in book["name"]:
            print(book["name"], book["category"])
            found = True
    if not found:
        print("未找到图书")


if __name__ == '__main__':
    lesson1()
