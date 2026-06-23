# 《Python程序设计基础——AI辅助学习》示例代码全集

## 第1单元 初探Python编程

### 理解程序设计

实战：设计定时提醒小程序（每40分钟提醒休息眼睛）

#### 1. 分析问题
定时提醒程序需每40分钟触发提醒，持续运行至用户终止，准确判断运行时长并处理终止操作。

#### 2. 设计算法
1. 程序启动，记录“开始时间”。
2. 循环检测是否收到用户终止指令：是则结束流程，否则继续。
3. 计算从“开始时间”到当前的总运行时长（单位：分钟）。
4. 判断运行时长是否为40的整数倍：是则弹出提醒后返回步骤2，否则等待1分钟后返回步骤2。

### 注释

#### （1）单行注释

```python
# 设置字体以便支持中文显示
plt.rcParams['font.sans-serif'] = ['SimHei']  # 使用黑体字
```

#### （2）多行注释

```python
"""
该代码用于绘制一周运动时间的柱状图
展示每天的运动时长，并进行中文显示支持
"""
```

### 代码缩进

```python
for bar in bars:
    height = bar.get_height()
```

---

## 第2单元 掌握Python语法

### 常量

示例1：定义塑料瓶和废旧电池的积分常量

```python
# 定义常量
POINT_PER_BOTTLE = 5     # 每个塑料瓶积5分
POINT_PER_BATTERY = 10   # 每节废旧电池积10分
```

### 变量

示例2：记录用户投放塑料瓶数量并更新积分

```python
# 定义变量
plastic_bottles = 5       # 用户投放了5个塑料瓶
plastic_bottles = plastic_bottles + 5 # 用户再次投放5个塑料瓶
# 查看变量结果
plastic_bottles
```

### 标识符与关键字

示例3：标识符的正确与错误使用

```python
# 错误示例
class = 5   # 错误：class是关键字，不能当变量用
2batteries = 2 # 错误：标识符不能以数字开头
paper-weight = 1.5 # 错误：包含特殊符号“-”
# 正确示例
class_name = 5
batteries2 = 2
paper_weight = 1.5 # 正确：使用下划线命名法，语义清晰
```

### 关键字

示例4：查看Python当前版本所有关键字

```python
# 关键字是Python的“保留字”，不能作为变量名使用
# 可使用以下代码在Python中查看当前版本的所有关键字
import keyword
keyword.kwlist
```

### 算术运算符

示例5：环保积分计算

```python
# 回收物品数量
plastic = 6
paper = 12
# 每个塑料瓶5分，每千克废纸12分
# 本次环保积分为
score = plastic * 5 + paper * 12
score
```

### 赋值运算符

示例6：累积积分到用户账户

```python
# 初始积分
total_score = 40
# 当天获得积分
daily_score = 18
# 更新后的积分为
total_score += daily_score
total_score
```

### 比较运算符

示例7：判断是否达到兑换奖品标准

```python
score = 58
# 是否达到兑换标准
is_qualified = score >= 60
is_qualified
```

### 运算符的优先级

示例8：运算符优先级示例

```python
result = 5 + 3 * 2 ** 2 > 10 and not False
# 计算顺序
# 第1步：2 ** 2 = 4
# 第2步：3 * 4 = 12
# 第3步：5 + 12 = 17
# 第4步：17 > 10 = True
# 第5步：not False = True
# 第6步：True and True = True
result  # 输出True
```

### 整型（int）

示例1：定义可回收物数量变量（整型）并验证类型

```python
# 定义可回收物数量变量（整型）
plastic_bottles = 4  # 塑料瓶数量
batteries = 2   # 废旧电池数量
# 使用type()函数可验证数据类型
print(plastic_bottles, type(plastic_bottles))
print(batteries, type(batteries))
```

### 浮点型（float）

示例2：定义可回收物重量变量（浮点型）并验证类型

```python
# 定义可回收物重量变量（浮点型）
paper_weight = 2.5      # 废纸重量
old_clothes = 1.8        # 旧衣物重量
# 使用type()函数可获取数据类型
print(paper_weight, type(paper_weight))
print(old_clothes, type(old_clothes))
```

### 字符串（str）

示例3：定义用户名和积分变量并验证类型

```python
# 定义用户名和积分累计过程变量（字符串类型）
user_name = '小明'  # 文本姓名
count_text = '15+20'  # 文本记录积分累计过程（数字形式的字符串）
total = 15 + 20   # 定义总积分变量（整型）
print(user_name, type(user_name)) # 输出：小明 <class 'str'>
print(count_text, type(count_text)) # 输出：15+20 <class 'str'>
print(total, type(total)) # 输出：35 <class 'int'>
```

### 常用转义字符

示例4：使用转义字符控制输出格式

```python
print('环保类别：\n\t1. 可回收物\n\t2. 厨余垃圾')  # \n换行，\t缩进
```

### 格式化字符串

示例5：使用f-string格式化输出

```python
name = '小明'       # 定义用户名（字符串变量）
score = 68          # 定义当前积分（数值变量）
# 格式化字符串：赋值给变量后输出
msg1 = f'{name}的环保积分是：{score} 分'
print(msg1)
# 格式化字符串：直接输出，同时计算变更后的积分
print(f'再回收2千克塑料，积分将变为：{score + 30} 分')
```

示例6：使用format()方法格式化输出

```python
name = '小明'
score = 98
# 1. 按顺序填充（占位符与参数一一对应）
print('{}的积分是：{} 分'.format(name, score))
# 2. 按指定位置填充（{0}对应第一个参数，{1}对应第二个参数，顺序可调整）
print('{1}的积分是：{0} 分'.format(score, name))
# 3. 按关键字填充（按参数名匹配占位符）
print('{n}的积分是：{s} 分'.format(n=name, s=score))
```

### 布尔型（bool）

示例7：定义积分是否达标变量（布尔类型）并验证类型

```python
# 定义积分是否达标变量（布尔类型）
total_score = 62                     # 积分总数
is_qualified = total_score >= 60    # 积分是否达标
# 使用type()函数可获取数据类型
print(is_qualified, type(is_qualified))
```

### 输入函数 input()

示例8：使用input()函数接受用户输入的可回收垃圾数量

```python
name = input('请输入您的姓名：') # 接收用户姓名（字符串）
plastic = int(input('请输入投放的塑料瓶数量：')) # 接收整数并转换类型
paper = float(input('请输入废纸重量（千克）：')) # 接收浮点数并转换类型
```

### 输出函数 print()

示例9：print()函数参数的综合应用

```python
# 用户信息
name = '小明'
plastic_bottles = 6
paper_weight = 2.5
score = 68
# 输出用户和当前积分
print('用户：', name, '当前积分：', score, '分')
# 使用sep参数输出今日投放信息，用" | "分隔 
print('今日投放：塑料瓶:', plastic_bottles, '个', '废纸:', paper_weight, '千克', sep=' | ')
```

### 常用内置函数

示例10：使用内置函数进行积分数据处理与分析

```python
# 各类垃圾积分（假设投放量与每类积分已知）
plastic_score = 15     # 可回收 - 废塑料
paper_score = 12       # 可回收 - 废纸
food_score = 12        # 不可回收 - 厨余
hazard_score = 40      # 不可回收 - 有害垃圾
# 可回收积分处理
total_recyclable = plastic_score + paper_score
max_recyclable = max(plastic_score, paper_score)
avg_recyclable = round(total_recyclable / 2, 2)
# 不可回收积分处理
total_non_recyclable = food_score + hazard_score
max_non_recyclable = max(food_score, hazard_score)
avg_non_recyclable = round(total_non_recyclable / 2, 2)
# 输出结果
print('可回收积分统计：')
print('总积分：', total_recyclable)
print('最高单项积分：', max_recyclable)
print('平均每项积分：', avg_recyclable)
print('\n不可回收积分统计：')
print('总积分：', total_non_recyclable)
print('最高单项积分：', max_non_recyclable)
print('平均每项积分：', avg_non_recyclable)
```

---

## 第3单元 控制程序流程

### 顺序结构

示例：录入学生基本信息并生成登记卡

```python
# 提示用户输入姓名
name = input('请输入姓名：')
# 提示用户输入班级
class_name = input('请输入班级：')
# 提示用户输入学号
student_id = input('请输入学号：')
# 整合信息为学生信息登记卡
info_card = f'姓名：{name}\n班级：{class_name}\n学号：{student_id}'
# 输出学生信息登记卡
print('\n=====学生信息登记卡=====')
print(info_card)
```

### 单分支结构

示例1：验证密码长度是否合格

```python
# 获取用户输入密码
password = input('请输入密码：')
# 验证用户输入的密码是否不少于8位
if len(password) >= 8:
    # 如果密码长度不少于8位，则输出密码合格
    print('密码长度合格！')
```

### 双分支结构

示例2：用户登录验证

```python
# 定义变量存储用户名和密码
username = 'xiaoming'
password = 'xm123456'
# 引导用户输入用户名和密码
input_u = input('请输入用户名：')
input_p = input('请输入密码：')
# 判断输入的用户名和密码是否正确
if input_u == username and input_p == password:
    print('登录成功！')
else:
    print('登录失败！')
```

### 三元表达式

示例3：检测用户名是否包含空格

```python
# 定义变量username接收用户输入的用户名
username = input('请输入用户名：')
# 使用if三元表达式判断用户名是否合格，并将结果存储到变量result中
result = '用户名不合格' if ' ' in username else '用户名合格'
# 输出判断结果
print(result)
```

### 多分支结构

示例4：登录界面功能选择

```python
# 输出登录界面的各个功能及编号
print('=====欢迎使用线上学习平台=====')
print('1. 用户登录')
print('2. 用户注册')
# 提示用户输入功能编号
num = input('请输入功能编号(1-2)：')
# 判断用户输入的编号
if num == '1':
    print('\n欢迎进入登录界面！')
elif num == '2':
    print('\n欢迎进入注册界面！')
else:
    print('\n输入编号错误！')
```

### 异常处理

示例5：验证手机号是否为纯数字

```python
# 提示用户输入手机号码
phone = input('请输入手机号码：')
# 尝试转换phone的数据类型为整型，若能正确转换，输出验证成功
try:
    int(phone)
    print('验证成功！')
# 若出现异常，输出验证失败
except:
    print('验证失败！')
```

### for循环

示例1：密码加密（每个字符ASCII码+1）

```python
# 引导用户输入密码
password = input('请输入密码：')
print('加密后的密码为:', end='')
# 定义循环变量i，从用户输入的密码中逐一提取字符
for i in password:
    # 获取当前字符的ASCII码
    ascii_num = ord(i)
    # 获取当前ASCII码+1的字符，即加密后的字符
    char = chr(ascii_num + 1)
    # 输出字符
    print(char, end='')
```

示例2：破解三位数字密码（最后一位为3）

```python
# 使用range()函数生成可迭代对象，并使用for循环遍历该对象
for i in range(103, 994, 10):
    # 每次循环输出抽查的序号
    print(f'尝试输入密码：{i}')
```

### while循环

示例3：密码验证（输入正确才登录）

```python
# 引导用户输入密码
password = input('请输入密码：')
# 判断用户输入的密码是否与'xm123456'不同
while password != 'xm123456':
    # 循环提示用户输入密码
    password = input('请输入密码：')
# 输出登录成功提示
print('登录成功!')
```

### 循环控制

示例4：屏蔽密码中的特殊字符

```python
# 定义变量user_input、password分别用于存储用户输入和处理后的密码
user_input = input('请输入密码：')
password = ''
# 使用for循环遍历用户输入字符串中的每个字符
for i in user_input:
    # 若遇到特殊字符则执行continue进入下一次循环
    if i in '$%@&*!#':
        continue
    # 将非特殊字符保存到变量password中
    password += i
print(f'处理后的密码为：{password}')
```

示例5：密码管理系统主菜单

```python
# 使用循环显示主菜单
while True:
    print('\n====欢迎使用密码管理系统！====')
    print('1. 用户注册\n2. 用户登录\n3. 退出系统')
    num = input('请输入你的选择(1-3):')
    # 若用户选择注册功能，则提示已注册
    if num == '1':
        print('已注册！')
    # 若用户登录功能，则提示已登录
    elif num == '2':
        print('已登录！')
    # 若用户选择退出，则提示程序结束，并执行break退出循环
    elif num == '3':
        print('程序结束，欢迎再次使用!')
        break
    # 否则，提示用户选择正确的功能
    else:
        print('请输入正确的编号！')
```

---

## 第4单元 应用数据容器

### 列表的应用

#### 通过中括号“[]”创建列表

示例1：创建空列表

```python
books = []
# 使用type()函数可获取数据类型
print(books, type(books))
```

示例2：创建非空列表及包含子列表的列表

```python
book = [1, '子夜', 32.5]
# 列表的元素也可以是列表
books = [[1, '子夜', 32.5], [2, '老人与海', 28.9]]
print(book, type(book))
print(books, type(books))
```

#### 通过list()函数创建列表

示例3：创建空列表和转换字符串为列表

```python
# 参数为空，创建空列表
book = list()
# 将字符串转换为列表
books = list('老人与海')
print(book, type(book))
print(books, type(books))
```

#### 访问列表内容

示例4：访问整个列表

```python
book = [1, '子夜', 32.5]
print(book)
```

示例5：索引访问列表元素

```python
book = [1, '子夜', 32.5]
# 使用索引请求获取列表元素时，只返回该元素，不包含中括号。
print(book[1])
```

示例6：获取元素对应的索引

```python
book = [1, '子夜', 32.5]
print(book.index(32.5))
```

示例7：列表切片操作

```python
books = ['子夜', '彷徨', '家', '日出', '论语', '谈美', '楚辞选']
# 从索引1开始到索引4（不包含）结束
print(books[1:4])
# 省略起始索引，默认为0
print(books[:4])
# 省略结束索引，默认到列表最后一个元素
print(books[4:])
# 步长为-1，从后向前显示全部列表元素
print(books[::-1])
# 步长为2，每隔一个元素选取一个
print(books[1:6:2])
```

示例8：for循环遍历列表

```python
books = ['子夜', '老人与海', '天工开物', '日出']
for book in books:
    print(book)
```

示例9：enumerate()函数遍历（获取索引和元素）

```python
books = ['子夜', '老人与海', '天工开物', '日出']
# enumerate(books) 每次产生(索引、值) 对，分配给 index 和 book_name
for index, book_name in enumerate(books, 1):
    print(f'{book_name}对应的序号是{index}')
```

#### 修改列表元素

示例10：append()方法添加元素

```python
books1 = ['子夜', '老人与海', '天工开物', '日出']
books2 = ['老人与海', '天工开物', '日出']
book_info = ['子夜', '茅盾']
books1.append('红星照耀中国')
books2.append(book_info)
print(books1)
print(books2)
```

示例11：筛选包含“数学”的书名并添加到列表

```python
# 在以下列表中找出包含“数学”的书名，添加至math_books
books = ['数学大师', '数学简史', '春水', '最后的数学问题', '名人传']
# 创建用于存储包含“数学”的书名的空列表
math_books = []
for book in books:
    if '数学' in book:
        math_books.append(book)
print(math_books)
```

示例12：insert()方法指定位置添加元素

```python
books = ['子夜', '老人与海', '天工开物', '日出']
# 在索引号1的位置添加新元素，原有的元素都向后移动了一个位置
books.insert(1, '红星照耀中国')
print(books)
```

示例13：extend()方法合并列表

```python
books1 = ['子夜', '老人与海']
books2 = ['天工开物', '日出']
# books1被修改，books2不会被修改
books1.extend(books2)
print(books1)
print(books2)
```

示例14：通过索引修改元素

```python
book_info = [2, '天工开物', '宋应星', '978-7-5538-1605-0', '清朝', '2022年', '自然科学']
book_info[4] = '明朝'
print(book_info)
```

#### 删除列表元素

示例15：pop()方法删除元素

```python
books1 = ['子夜', '老人与海', '天工开物', '日出', 4]
books2 = ['子夜', 4, '老人与海', '天工开物', '日出']
# 删除books1中最后一个元素，并返回该元素的值
last_i = books1.pop()
# 删除books2中索引为1的元素，并返回该元素的值
second_i = books2.pop(1)
print(last_i)
print(second_i)
print(books1)
print(books2)
```

示例16：remove()方法删除指定值元素

```python
books = ['子夜', '老人与海', '天工开物', '日出', '老人与海']
# 将删除第一个匹配的元素
books.remove('老人与海')
print(books)
# 将抛出异常，因为没有该元素
books.remove('红楼梦')
print(books)
```

示例17：clear()方法清空列表

```python
author = ['鲁迅', '海明威']
# 删除author中所有元素，返回空列表
author.clear()
print(author)
```

示例18：del语句删除元素或列表

```python
books1 = ['子夜', '天工开物', '日出', '老人与海']
books2 = ['西游记', '儒林外史', '傅雷家书', '水浒传', '三国演义', '红楼梦']
books3 = ['史记', '论语']
# 删除books1中索引号为1的元素
del books1[1]
# 删除books2索引号1到3（不包含）的元素
del books2[1:3]
# 删除books3整个列表
del books3
print(books1)
print(books2)
# 输出books3将会抛出一个异常，因为列表已经被删除
print(books3)
```

### 字典的操作

#### 通过大括号“{}”创建字典

示例1：创建空字典

```python
books = {}
print(books, type(books))
```

示例2：创建包含键值对的非空字典

```python
book_info = {'书名': '子夜', '作者': '茅盾'}
print(book_info)
```

#### 通过dict()函数创建字典

示例3：创建空字典和带键值对的字典

```python
# 无参数，创建空字典
books = dict()
# 带有键值对的参数
book_info = dict(书名='子夜', 作者='茅盾')
print(books)
print(book_info)
```

示例4：zip()函数创建字典

```python
book_name = ['子夜', '老人与海']
author = ['茅盾', '海明威']
book_info = dict(zip(book_name, author))
print(book_info)
```

示例5：fromkeys()方法创建字典

```python
book_name = ['子夜', '老人与海']
# 只提供键的参数，值的初始值都为None
book_info1 = dict.fromkeys(book_name)
# 值的初始值都为第2个参数
book_info2 = dict.fromkeys(book_name, '文学类')
print(book_info1)
print(book_info2)
```

#### 访问字典

示例6：for循环遍历字典的键

```python
book_info = {
    '书名': '全球科技通史',
    '作者': '吴军',
    'ISBN号': '9787521701425',
    '图书类别': '科技'
}
for key in book_info:
    print(key)
```

示例7：items()、keys()、values()方法遍历

```python
books = {'全球科技通史': '科技类', '老人与海': '文学类'}
# 输出两组键值对
for item in books.items():
    print(item, end=' ')
# 换行控制
print()
# 输出两组键
for key in books.keys():
    print(key, end=' ')
print()
# 输出两组键对应的值
for value in books.values():
    print(value, end=' ')
```

示例8：通过键获取值（不存在则抛异常）

```python
books = {'子夜': '茅盾', '老人与海': '海明威'}
print(f'《老人与海》的作者是{books["老人与海"]}。')
# 指定了不存在的键，将抛出异常
print(f'《西游记》的作者是{books["西游记"]}')
```

示例9：if语句检验键是否存在

```python
books = {'子夜': '茅盾', '老人与海': '海明威'}
if '西游记' in books:
    print(f'《西游记》的作者是{books["西游记"]}')
else:
    print('无此图书！')
```

示例10：get()方法获取值（不存在返回默认值）

```python
books = {'子夜': '茅盾', '老人与海': '海明威'}
print(f'《子夜》的作者是：{books.get("子夜", "未找到该书籍！")}')
print(f'《西游记》的作者是：{books.get("西游记", "未找到该书籍！")}')
```

#### 更新字典

示例11：修改已有键的值和添加新键值对

```python
books = {'子夜': '茅盾', '骆驼祥子': '鲁迅'}
books['骆驼祥子'] = '老舍'
books['家'] = '巴金'
print(books)
```

#### 删除字典元素

示例12：del语句删除键值对

```python
books = {'子夜': '茅盾', '骆驼祥子': '老舍', '家': '巴金'}
# 删除键值对
del books['家']
print(books)
# 指定了不存在的键，将抛出异常
del books['日出']
print(books)
```

示例13：pop()方法删除指定键值对

```python
books = {'子夜': '茅盾', '骆驼祥子': '老舍', '家': '巴金'}
author = books.pop('家')
book2 = books.pop('西游记', '未找到该书！')
print(author)
print(book2)
print(books)
```

### 集合的运用

#### 通过大括号“{}”创建集合

示例1：创建存放图书类别的集合

```python
categories = {'文学', '科技', '艺术'}
print(categories, type(categories))
```

#### 通过set()函数创建集合

示例2：转换列表和字典为集合

```python
books_list = ['文学', '科技', '艺术', '文学']
books_d = {'书名': '子夜', '作者': '茅盾'}
# 如有相同元素，只保留一个元素
categories = set(books_list)
# 参数如果为字典类型，使用键创建集合
keys = set(books_d)
print(categories, type(categories))
print(keys, type(keys))
```

#### 集合的访问

示例3：for循环遍历集合

```python
categories = {'文学', '科技', '艺术'}
for category in categories:
    print(category)
```

#### 集合的操作

示例4：add()和update()方法添加元素

```python
books1 = {'大学', '中庸', '孟子'}
books2 = {'西游记', '三国演义'}
# 向集合中添加一个元素
books1.add('论语')
# 将列表中的元素全部添加至集合
books2.update(['红楼梦', '水浒传'])
print(books1)
print(books2)
```

示例5：remove()、pop()、clear()方法删除元素

```python
books = {'大学', '中庸', '孟子', '西游记', '三国演义'}
books.remove('大学')
print(books)
books.pop()
print(books)
books.clear()
print(books)
```

#### 集合的运算

示例6：交集、并集、差集运算

```python
# 第一排书架存放的图书类别
bookshelf1 = {'文学', '艺术', '科技', '历史'}
# 第二排书架存放的图书类别
bookshelf2 = {'自然科学', '文学', '工具书', '法律'}
print(f'两排书架共同包含的图书类别有{bookshelf1 & bookshelf2}')
print(f'两排书架存放的所有图书类别包括{bookshelf1 | bookshelf2}')
print(f'第一排书架包含而第二排书架未包含的图书类别是{bookshelf1 - bookshelf2}')
```

### 元组的特性

#### 通过小括号“()”创建元组

示例1：创建空元组

```python
t = ()
print(t, type(t))
```

示例2：创建单个元素的元组（需加逗号）

```python
# 只有一个元素的元组，后面加逗号
book1 = ('大学',)
# 如果没有逗号，将视为赋值语句，输出字符串
book2 = ('大学')
print(book1, type(book1))
print(book2, type(book2))
```

示例3：创建多元素元组

```python
sishu = ('大学', '中庸', '论语', '孟子')
print(sishu, type(sishu))
```

示例4：省略小括号创建元组

```python
sishu = '大学', '中庸', '论语', '孟子'
print(sishu, type(sishu))
```

#### 通过tuple()函数创建元组

示例5：转换列表、集合、字典、字符串为元组

```python
# 将列表转换为元组
sishu = tuple(['大学', '中庸', '论语', '孟子'])
# 将集合转换为元组
categories = tuple({'文学', '科技', '艺术'})
# 将字典的键转换为元组
bookshelf = tuple({(3, 2): '子夜', (2, 1): '老人与海'})
# 将字符串转换为元组
book_name = tuple('老人与海')
print(sishu)
print(categories)
print(bookshelf)
print(book_name)
```

#### 访问元组内容

示例6：访问整个元组

```python
sishu = ('大学', '中庸', '论语', '孟子')
print(sishu, type(sishu))
```

示例7：索引访问元组元素

```python
sishu = ('大学', '中庸', '孟子', '论语')
print(f'按照儒家思想的逻辑体系，四书中的第一本是《{sishu[0]}》。')
print(f'按照儒家思想的逻辑体系，四书中的最后一本是《{sishu[-1]}》。')
```

示例8：元组切片操作

```python
books = ('子夜', '彷徨', '家', '日出', '论语', '谈美', '楚辞选')
# 省略起始索引，默认为0，到索引4（不包括）结束
print(books[:4])
# 步长为-1，从后向前显示全部元组元素
print(books[::-1])
# 步长为2，每隔一个元素选取一个
print(books[1:6:2])
```

示例9：for循环遍历元组

```python
famous_books = ('红楼梦', '水浒传', '西游记', '三国演义')
print('中国四大名著有：')
for book in famous_books:
    print(book)
```

#### 元组的删除

示例10：del语句删除整个元组

```python
author = ('老舍', '鲁迅', '冰心')
# 删除整个元组
del author
# 将抛出NameError异常，因为元组已经被删除
print(author)
```

---

## 第5单元 实现函数封装

### 函数的定义与调用

#### 函数的定义

示例1：无参数自定义函数（显示欢迎信息）

```python
def display_welcome():
    '''显示欢迎界面'''
    print('===== 欢迎使用简易工资计算系统 =====')
    print('本系统根据职位、出勤天数和加班时长计算工资')
    print('---------------------------------------')
```

示例2：带参数自定义函数（显示个性化欢迎词）

```python
def show_welcome(username):
    '''显示个性化欢迎界面'''
    print(f'===== 欢迎{username}使用工资计算系统 =====')
    print('本系统将根据您的职位和考勤计算工资')
    print('----------------------------------')
```

#### 函数的调用

示例3：调用无参函数display_welcome()

```python
display_welcome()
# 程序运行至以上语句才会进入函数，顺序执行函数体中的代码
```

示例4：调用有参函数show_welcome()

```python
show_welcome('王小明')
```

#### 函数的返回值

示例5：自定义函数返回个性化欢迎信息

```python
def generate_welcome(name):
    '''生成个性化欢迎消息并返回字符串'''
    # 使用三引号字符串保持格式
    welcome_msg = f"""
===== 欢迎进入工资管理系统 =====
尊贵的{name}，您好！
=============================
    """
    return welcome_msg
# 调用函数
print(generate_welcome('王小明'))
```

### 函数的参数传递

#### 位置参数

示例1：计算基本工资（出勤天数×日工资）

```python
def base_salary(days, daily_salary):
    # 基本工资=出勤天数*日工资
    salary = days * daily_salary
    return salary
# 调用函数，传入实际参数（出勤天数和日工资），输出结果
print(f'您的基本工资是{base_salary(22, 150)}元')
```

示例2：根据职位计算基本工资（工程师日薪300，其他280）

```python
def calculate_base_salary(attendance_days, position):
    if position == '工程师':
        daily_salary = 300
    else:
        daily_salary = 280
    # 基本工资=出勤天数*日工资
    return attendance_days * daily_salary
# 调用函数，传入实际参数（出勤天数和职位），输出结果
print(f'工程师的基本工资是{calculate_base_salary(20, "工程师")}元')
print(f'经理的基本工资是{calculate_base_salary(22, "经理")}元')
```

#### 关键字参数

示例3：计算加班工资（按职位、时长、倍数）

```python
def overtime(hours, position, multiplier):
    '''判断岗位，根据岗位返回加班工资'''
    if position == '工程师':
        print(f'工程师加班工资是{hours*300/8*multiplier}元。')
    else:
        print(f'{position}加班工资是{hours*280/8*multiplier}元。')
# 关键字调用方式
overtime(position='经理', hours=10, multiplier=2)
overtime(multiplier=1.8, hours=15, position='工程师')
```

#### 默认参数

示例4：获取不同岗位日工资（默认岗位为“实习生”）

```python
def get_daily_salary(position='实习生'):  # 默认处理实习生岗位
    salary = {'经理':280, '工程师':300, '实习生':150}
    return f'{position}的日工资是{salary.get(position, 100)}元'
# 调用示例
print(get_daily_salary())  # 输出150（使用默认值）
print(get_daily_salary('工程师')) # 输出300
print(get_daily_salary('其他岗位'))  # 输出100
```

#### 可变参数*args

示例5：计算总工资（基本工资+不定数量奖金）

```python
def calculate_total(base_salary, *bonuses):
    # 计算员工总工资（基本工资+所有奖金）
    total = base_salary
    for bonus in bonuses:
        total += bonus
    return total
# 员工A：没有奖金
print(f'员工A工资总额：{calculate_total(5000)}元')
# 员工B：有多个奖金项
print(f'员工B工资总额：{calculate_total(5000, 1000, 500, 300)}元')
# 员工C：奖金存储在列表中
extra_bonus = [800, 200, 100]
print(f'员工C工资总额：{calculate_total(5000, *extra_bonus)}元')
```

#### 可变参数**kwargs

示例6：生成工资明细单（不定数量扣除项）

```python
def generate_payslip(name, base_salary, **deductions):
    # 生成工资明细单
    print(f'=== {name}的工资明细单 ===')
    print(f'基本工资：{base_salary:.2f}元')
    # 累计各项扣除
    total_deductions = 0
    for item, amount in deductions.items():
        print(f'{item}扣除：{amount:.2f}元')
        total_deductions += amount
    # 计算实发工资
    net_salary = base_salary - total_deductions
    print('--------------------')
    print(f'应发工资：{base_salary:.2f}元')
    print(f'累计扣除：{total_deductions:.2f}元')
    print(f'实发工资：{net_salary:.2f}元')
    print('====================\n')
# 函数调用
# 情况1：无扣除项
generate_payslip('员工A', 8000)
# 情况2：多个扣除项
generate_payslip('员工B', 10000, 社保=850.5, 个税=1200, 公积金=500)
# 情况3：使用字典解包
extra_deductions = {'餐费': 200, '水电费': 150}
generate_payslip('员工C', 7500, **extra_deductions)
```

### 变量的作用域

### 全局变量

示例1：计算员工工资（基本工资+全公司统一奖金）

```python
# 全公司统一奖金（全局变量）
company_bonus = 2000
def calculate_salary(base, name):
    '''计算员工工资（基本工资+统一奖金）'''
    total = base + company_bonus
    return f'{name}的工资为{total}元'
# 测试全局变量影响
print(calculate_salary(8000,'李浩'))
print(calculate_salary(7600,'王红玉'))
```

### 局部变量

示例2：计算员工工资（含特殊奖金）

```python
# 全公司统一奖金（全局变量）
company_bonus = 2000
def calculate_salary(base, name):
    '''计算员工工资'''
    # 局部变量：特殊员工奖金（仅在本函数有效）
    special_bonus = 3000 if name == '王小明' else 0
    # 总奖金 = 特殊奖金存在时优先使用，否则用全局奖金
    total_bonus = special_bonus if special_bonus else company_bonus
    # 计算总工资
    total = base + total_bonus
    return f'{name}的工资为{total}元'
print(calculate_salary(5000, '王小明'))
print(calculate_salary(5000, '李红'))
# 尝试打印统一奖金和特殊奖金
try:
    print(f'全公司统一奖金为{company_bonus}元')
    print(f'特殊员工奖金为{special_bonus}元')
except NameError as e:
    print('错误信息：', e)  # 会提示变量未定义，证明局部变量已失效
```

### global语句

示例3：修改全局奖金金额

```python
# 全公司统一奖金（全局变量）
company_bonus = 2000
def update_global_bonus(new_bonus):
    '''修改全局奖金'''
    global company_bonus  # 关键声明
    company_bonus = new_bonus
    print(f'【系统通知】全公司统一奖金已调整为{company_bonus}元。')
update_global_bonus(3000)
```

---

## 第6单元 操作文件系统

### 文件的打开与关闭

#### 文件的打开

示例1：打开文件并查看文件对象类型

```python
file_obj = open('contacts.txt', 'r', encoding='utf-8')
print(file_obj, type(file_obj))
```

示例2：使用绝对路径打开文件

```python
file_obj = open(r'C:\Users\Administrator\PycharmProjects\pythonProject\contacts.txt', 'r', encoding='utf-8')
print(file_obj)
```

示例3：只读模式打开不存在的文件（抛异常）

```python
# 通讯录文件my_contact.txt未创建，将抛出异常
file_obj = open('my_contact.txt', 'r', encoding='utf-8')
```

示例4：未指定编码格式打开文件（中文乱码）

```python
file_obj = open('contacts.txt', 'r')
content = file_obj.read()
print('未指定编码的文件内容如下：')
print(content)
```

#### 文件的关闭

示例5：使用close()方法关闭文件

```python
file_obj = open('contacts.txt') # 打开文件
print(file_obj) # 处理文件
file_obj.close() # 关闭文件
```

#### with open语句

示例6：使用with open语句打开文件（自动关闭）

```python
with open('contacts.txt', 'w', encoding='utf-8') as file_obj:
    print(file_obj, type(file_obj))
```

### 文件的读写

#### 读取文件

示例1：read()方法读取全部内容

```python
with open('contacts.txt', 'r', encoding='utf-8') as f:
    # 读取并输出文件的全部内容
    content = f.read()
    print('文件内容如下：')
    print(content)
```

示例2：read()方法读取指定字符数（第一行）

```python
with open('contacts.txt', 'r', encoding='utf-8') as f:
    # 读取并输出文件的前35个字符，也就是第一行内容
    content = f.read(35)
    print('第一行内容如下：')
    print(content)
```

示例3：readline()方法逐行读取

```python
with open('contacts.txt', 'r', encoding='utf-8') as f:
    line1 = f.readline()
    line2_name = f.readline(2)
    print(f'第一条联系人记录：{line1.strip()}')
    print(f'第二条联系人姓名：{line2_name}')
```

示例4：readlines()方法读取所有行（返回列表）

```python
with open('contacts.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()
    print('字符串列表内容如下：')
    print(lines)
    print()
    print('文件每一行内容如下：')
    for line in lines:
        print(line.strip()) # 去除换行符
```

#### 写入文件

示例5：write()方法创建文件并写入内容

```python
with open('contacts_new.txt', 'w', encoding='utf-8') as f:
    # 写入联系人信息并统计写入的字符数
    chars = f.write('马小跳,13800000001,maxiaot@example.com\n')
    print(f'写入完成！共写入{chars}个字符。')
```

示例6：a+模式追加内容并读取

```python
# 以a+模式打开文件
with open('contacts.txt', 'a+', encoding='utf-8') as f:
    # 在文件末尾追加联系人
    f.write('苏和,13500000004,suhe@example.com\n')
    # 将文件指针移动到文件开头以读取全部内容
    f.seek(0)
    # 读取并输出通讯录的全部内容
    content = f.read()
    print('追加后的文件内容如下：')
    print(content)
```

示例7：writelines()方法写入列表内容（覆盖旧内容）

```python
lines = [
    '汪青青,13510000001,wangqingq@example.com\n',
    '孙千惠,13510000002,sunqianh@example.com\n',
    '周美,13510000003,zhoumei@example.com'
]
# 以w+模式打开文件，将lines列表中的内容写入文件覆盖旧内容
with open('contacts.txt', 'w+', encoding='utf-8') as file:
    file.writelines(lines)
    file.seek(0)
    content = file.read()
    print('通讯录更新后内容如下：')
    print(content)
```

### 文件与目录管理

#### 文件管理

示例1：文件重命名（os.rename()）

```python
import os
file_name = 'contacts_v2.txt'
backup_file_name = 'contacts_new.txt'
os.rename(file_name, backup_file_name)
print('文件重命名成功！')
```

示例2：重命名不存在的文件（抛异常）

```python
import os
# “contacts_old.txt”文件不存在，程序将抛出异常
file_name = 'contacts_old.txt'
backup_file_name = 'contacts_new.txt'
os.rename(file_name, backup_file_name)
print('文件重命名成功！')
```

示例3：文件复制（shutil.copy()）

```python
import shutil
shutil.copy('contacts.txt', 'backup_folder')
print('文件已复制到backup_folder目录！')
```

示例4：文件移动并改名（shutil.move()）

```python
import shutil
shutil.move('contacts.txt', 'backup_folder\\new.txt')
print('文件已移动到backup_folder目录且重名为new.txt！')
```

示例5：文件删除（os.remove()）

```python
import os
file_to_delete = 'contacts_backup.txt'
os.remove(file_to_delete)
print(f'已删除文件{file_to_delete}')
```

示例6：删除目录（os.remove()抛异常）

```python
import os
# backup_contacts为目录而非文件，系统将抛出异常
file_to_delete = 'backup_contacts'
os.remove(file_to_delete)
print(f'已删除文件{file_to_delete}')
```

#### 目录管理

示例7：创建单级目录（os.mkdir()）

```python
import os
fold_name = 'backup_contacts'
os.mkdir(fold_name)     # 创建目录
print(f'已成功创建备份目录{fold_name}!')
```

示例8：创建多级目录（父目录不存在抛异常）

```python
import os
# F盘下“python”目录不存在，系统将抛出异常
fold_name = r'F:\python\backup_contacts' # r前缀使用原始字符串
os.mkdir(fold_name)
print(f'已成功创建备份目录{fold_name}!')
```

示例9：删除空目录（os.rmdir()）

```python
import os
folder_name = 'backup_contacts'
os.rmdir(folder_name)
print(f'已删除空目录{folder_name}')
```

示例10：删除非空目录（os.rmdir()抛异常）

```python
import os
# 若backup中包含子目录，系统将抛出异常
folder_name = 'backup'
os.rmdir(folder_name)
print(f'已删除目录{folder_name}')
```

### 文件操作中的异常处理

#### 预判异常

示例11：读取文件前检查文件是否存在

```python
import os
file_name = 'contacts.txt'
# 先检查文件是否存在（假设未创建文件contacts.txt）
if os.path.exists(file_name):
    # 文件存在，安全打开并读取内容
    with open(file_name, 'r', encoding='utf-8') as f:
        content = f.read()
        print('文件内容如下：')
        print(content)
else:
    # 文件不存在，显示错误信息
    print(f'错误：文件{file_name}不存在')
```

示例12：重命名前检查源文件和目标文件状态

```python
import os
# 设定源文件file_name和目标文件backup_file_name
file_name = 'contacts_old.txt'
backup_file_name = 'contacts_new.txt'
# 先检查文件是否存在（假设当前目录已包含源文件和目标文件）
if os.path.exists(file_name):
    if not os.path.exists(backup_file_name):
        os.rename(file_name, backup_file_name)
        print(f'文件重命名成功！')
    else:
        print(f'无法重命名：目标文件 {backup_file_name} 已存在')
else:
    print(f'错误：源文件{file_name}不存在')
```

#### 捕获异常

示例13：捕获文件读写权限/模式异常

```python
import os
file_name='contacts.txt'
if os.path.isfile(file_name):
    try:
        # 以a模式打开文件
        with open(file_name, 'a', encoding='utf-8') as f:
            # 写入联系人信息
            f.write('马小跳,13500000001,zhangyan@example.com\n')
            # 读取并输出更新后的文件内容
            f.seek(0)
            contact = f.read()  # a模式只能追加内容，并不支持读取操作
            print('更新后的文件内容如下：')
            print(contact)
    except Exception as e:
        print(f'读取文件失败：{e}')
else:
    print(f'{file_name}文件不存在或不是文件！')
```