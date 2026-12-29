export const databaseChapters = [
  {
    id: 'ch2', title: '第二章 SQL 查询与数据操作', source: '数据库原理与应用-第二章复习.pptx',
    sections: [
      { heading: '查询语句的执行思路', body: '先确定 FROM 数据来源，再用 WHERE 筛选行。需要统计时使用 GROUP BY 分组，使用 HAVING 筛选分组结果，最后用 ORDER BY 排序。WHERE 发生在分组前，HAVING 发生在分组后。', code: 'SELECT deptno, COUNT(*) AS total, AVG(sal) AS avg_sal\nFROM emp\nWHERE sal > 2000\nGROUP BY deptno\nHAVING COUNT(*) >= 2\nORDER BY avg_sal DESC;' },
      { heading: '聚合函数与 NULL', body: 'COUNT(*) 统计记录数，COUNT(列名) 只统计该列非 NULL 的值。SUM、AVG、MAX、MIN 用于数值列。判断平均值题时要注意 NULL 不参与 AVG，分组列必须出现在 GROUP BY 或聚合函数中。', bullets: ['COUNT(*) 与 COUNT(列名) 的结果可能不同', 'HAVING 不能替代所有 WHERE 条件', '分组查询的 SELECT 列表要符合分组规则'] },
      { heading: '连接查询', body: 'INNER JOIN 只保留两表匹配的记录。LEFT JOIN 保留左表全部记录，右表没有匹配时补 NULL。RIGHT JOIN 保留右表全部记录。连接条件一般写在 ON 子句中，过滤条件写在 WHERE 子句中。', code: 'SELECT e.empno, e.ename, d.dname\nFROM emp e\nINNER JOIN dept d ON e.deptno = d.deptno\nWHERE e.sal >= 3000\nORDER BY e.deptno;' },
      { heading: '插入、更新与删除', body: 'INSERT 可以指定列插入一行或多行，也可以使用 INSERT INTO ... SELECT ... 批量插入。UPDATE 和 DELETE 省略 WHERE 会影响整张表，考试中经常把这个作为易错点。TRUNCATE TABLE 删除表中全部记录，通常比逐行 DELETE 更适合清空表。', code: 'INSERT INTO dept(deptno, dname, loc) VALUES (50, \'HR\', \'CHINA\');\nUPDATE dept SET loc = \'SHANGHAI\' WHERE deptno = 50;\nDELETE FROM dept WHERE deptno = 50;' },
      { heading: '子查询与视图', body: '子查询可以放在 WHERE、FROM 或 SELECT 中。EXISTS 用来判断子查询是否返回记录，常用于“至少满足一个条件”的查询。视图用 CREATE VIEW 保存查询定义，可以隐藏复杂查询并限制用户可见列。' }
    ],
    checks: [
      ['HAVING 主要筛选什么？', ['单行记录', '分组结果', '数据库用户', '表结构'], 1, 'HAVING 在 GROUP BY 之后筛选分组结果。'],
      ['LEFT JOIN 会保留哪一侧的全部记录？', ['左表', '右表', '两表都不保留', '只保留匹配行'], 0, '左外连接保留左表全部行。'],
      ['省略 WHERE 的 UPDATE 会发生什么？', ['只更新第一行', '更新所有记录', '语句自动报错', '只更新 NULL 行'], 1, '没有 WHERE 就没有行过滤条件。']
    ]
  },
  {
    id: 'ch3', title: '第三章 存储函数、流程控制与存储过程', source: '数据库原理与应用-第三章复习.pptx',
    sections: [
      { heading: '存储函数', body: '存储函数使用 CREATE FUNCTION 定义，必须声明 RETURNS 类型，并在 BEGIN ... END 中使用 RETURN 返回一个值。调用函数通常写在 SELECT 表达式中，删除时使用 DROP FUNCTION 函数名。', code: 'DELIMITER @@\nCREATE FUNCTION sum_fn(a DECIMAL(5,2), b DECIMAL(5,2))\nRETURNS DECIMAL(5,2)\nBEGIN\n  RETURN a + b;\nEND @@\nDELIMITER ;\nSELECT sum_fn(7, 3);' },
      { heading: '变量与条件判断', body: '存储程序中的局部变量用 DECLARE 声明，通常必须放在程序块开始位置。IF ... ELSEIF ... ELSE 适合连续区间判断。CASE 表达式形式比较一个表达式与多个值，条件形式直接写 WHEN 条件。', bullets: ['变量名不要写成带 @ 的会话变量', 'IF 结束用 END IF', 'CASE 结束用 END', '没有 DEFAULT 的局部变量通常初值为 NULL'] },
      { heading: '三种循环', body: 'LOOP 不带自动结束条件，通常在 IF 中用 LEAVE 离开。WHILE 先判断后执行，条件一开始不成立时一次也不执行。REPEAT 先执行循环体再判断 UNTIL，因此至少执行一次。', code: 'SET total = 0;\nWHILE n > 0 DO\n  SET total = total + n;\n  SET n = n - 1;\nEND WHILE;' },
      { heading: '存储过程与参数方向', body: '存储过程使用 CREATE PROCEDURE 创建并用 CALL 调用。IN 参数由调用者传入，OUT 参数由过程写回，INOUT 参数既接收初始值又返回修改后的值。OUT 参数常与 SELECT ... INTO 配合。', code: 'CREATE PROCEDURE dept_p2(\n  IN i_no DECIMAL(2,0),\n  OUT o_name VARCHAR(14),\n  OUT o_loc VARCHAR(13)\n)\nBEGIN\n  SELECT dname, loc INTO o_name, o_loc\n  FROM dept WHERE deptno = i_no;\nEND;' }
    ],
    checks: [
      ['存储函数必须具备什么？', ['OUT 参数', 'RETURNS 和 RETURN', '视图', '触发器'], 1, '函数要声明返回类型并通过 RETURN 返回值。'],
      ['REPEAT 循环的执行特点是？', ['可能一次也不执行', '至少执行一次', '只能执行两次', '不能使用条件'], 1, 'REPEAT 先执行，再判断 UNTIL。'],
      ['OUT 参数的作用是？', ['只读取输入', '向调用者返回过程结果', '定义表名', '修改 SQL 分隔符'], 1, 'OUT 由过程赋值，调用者在执行后读取。']
    ]
  },
  {
    id: 'ch4', title: '第四章 关系代数与 SQL 对应', source: '数据库原理与应用-第四章复习.pptx',
    sections: [
      { heading: '选择与投影', body: '选择运算 σ 按条件筛选元组，对应 SQL 的 WHERE。投影运算 π 选取属性列，对应 SQL 的 SELECT 列表。先选择再投影通常可以减少中间结果。', code: 'σ sal >= 3000 (emp)\nπ empno, ename (emp)' },
      { heading: '集合运算', body: '并、交、差要求两个关系相容，也就是属性个数相同、对应属性域相容。笛卡尔积把两个关系的任意元组组合起来，结果通常较大，实际查询中经常与选择条件组合成连接。', bullets: ['并：两个结果合并并去掉重复元组', '差：出现在第一个关系而不在第二个关系中的元组', '笛卡尔积：两表所有组合'] },
      { heading: '连接与除法', body: '等值连接按相等条件组合两个关系，自然连接会自动匹配同名属性。除法适合表达“选修全部课程”“满足所有要求”等全称查询，通常要结合差集或计数来理解。', code: 'SELECT s.sno, s.sname\nFROM student s\nJOIN sc ON s.sno = sc.sno\nJOIN course c ON sc.cno = c.cno\nWHERE c.cname = \'数据库原理\';' },
      { heading: '答题步骤', body: '关系代数题先写目标列，再写筛选条件，最后补连接路径。SQL 题先检查 FROM 和 JOIN 是否能得到所需表，再检查 WHERE、GROUP BY 和 HAVING 的位置。' }
    ],
    checks: [
      ['选择运算 σ 主要对应 SQL 哪个部分？', ['SELECT 列表', 'WHERE 条件', 'ORDER BY', 'INSERT'], 1, 'σ 过滤行，对应 WHERE。'],
      ['投影运算 π 主要选择什么？', ['属性列', '数据库用户', '事务日志', '索引页'], 0, 'π 选择输出属性。'],
      ['除法运算适合表达什么？', ['任意一行', '满足全部条件', '删除表', '修改列类型'], 1, '除法常用于全称查询。']
    ]
  },
  {
    id: 'ch8', title: '第八、十章 数据库概念设计与 E-R 模型', source: '数据库原理与应用-第八、十章复习.pptx',
    sections: [
      { heading: '数据库设计流程', body: '数据库设计通常经历需求分析、概念结构设计、逻辑结构设计、物理结构设计、实施和运行维护。概念结构设计的结果是全局 E-R 模型，逻辑设计负责把 E-R 模型转换为关系模式。', bullets: ['需求分析明确数据和业务规则', '概念设计识别实体、属性和联系', '逻辑设计确定关系、主键和外键', '物理设计考虑存储和索引'] },
      { heading: '实体、属性与联系', body: '实体是现实世界中可以区分的对象，属性描述实体的特征，联系表示实体之间的关联。属性应尽量不可再分，能独立参与联系和维护的概念通常更适合作为实体。', bullets: ['实体有自己的标识和属性', '属性不应再包含其他属性', '联系也可以拥有属性，例如选课成绩'] },
      { heading: '局部 E-R 模型合并', body: '局部模型可以按用户群体或业务范围划分，再合并为全局模型。合并时要处理属性冲突、命名冲突和结构冲突。处理冲突后还要检查是否出现重复实体、冗余联系或不一致的主键。', bullets: ['同名异义和异名同义属于命名冲突', '类型、单位和取值范围不同属于属性冲突', '同一对象抽象层次不同属于结构冲突'] },
      { heading: 'E-R 图转换为关系模式', body: '强实体通常转换为一个关系，实体码成为主键。一对多联系把一方主键放到多方作为外键，多对多联系要建立独立关系保存双方主键和联系属性。弱实体关系必须包含强实体主键。', code: 'Student(sid, sname, ... )\nCourse(cid, cname, ... )\nSC(sid, cid, score)\n-- SC 的主键通常为 (sid, cid)' }
    ],
    checks: [
      ['一对多联系的主键通常放在哪里？', ['一方关系', '多方关系作为外键', '数据库名称', '视图定义'], 1, '一方主键放入多方关系作为外键。'],
      ['多对多联系通常如何转换？', ['删除联系', '建立独立联系关系', '只保留一方', '转换成视图'], 1, '独立关系保存双方主键和联系属性。'],
      ['同名异义属于哪类冲突？', ['属性冲突', '命名冲突', '结构冲突', '事务冲突'], 1, '同一个名称在不同局部模型中含义不同。']
    ]
  },
  {
    id: 'ch9', title: '第九章 函数依赖与关系规范化', source: '数据库原理与应用-第九章复习.pptx',
    sections: [
      { heading: '函数依赖', body: 'X → Y 表示当 X 的值确定时，Y 的值也唯一确定。自反律、增广律和传递律是 Armstrong 公理的基础，还可以推出合并律、分解律和伪传递律。', code: 'X → Y，Y → Z  ⇒  X → Z\nX → Y，X → Z  ⇒  X → YZ\nX → YZ  ⇒  X → Y，X → Z' },
      { heading: '属性集闭包与候选键', body: '求 X 的闭包 X+ 时，先把 X 放入闭包，再不断应用左部已经包含在闭包中的函数依赖，直到不能增加属性。如果 X+ 包含全部属性，X 是超键。去掉多余属性后仍能决定全部属性的最小超键是候选键。', bullets: ['闭包是求候选键的核心工具', '候选键必须满足唯一性和最小性', '主属性是候选键中的属性'] },
      { heading: '最小函数依赖集', body: '最小覆盖的步骤是把右部拆成单属性，检查左部是否有多余属性，再删除可以由其他依赖推出的冗余依赖。每条依赖只保留必要部分。', code: 'A → BC  拆成  A → B，A → C\nAB → C  检查 A 或 B 是否可以删除\n删除可由其他依赖推导出的冗余项' },
      { heading: '1NF、2NF、3NF 和 BCNF', body: '1NF 要求属性值不可再分。2NF 在 1NF 基础上消除非主属性对候选键的部分依赖。3NF 继续消除非主属性对候选键的传递依赖。BCNF 要求每个非平凡函数依赖的决定因素都是超键。', bullets: ['范式越高通常冗余越少', '分解要检查无损连接', '需要时还要检查依赖保持'] }
    ],
    checks: [
      ['如果 X+ 包含关系的全部属性，X 是什么？', ['外键', '超键', '视图', '索引'], 1, '闭包包含全部属性说明 X 能唯一确定整行。'],
      ['2NF 主要消除什么？', ['重复表名', '部分函数依赖', '所有外键', '所有连接'], 1, '2NF 关注非主属性对候选键的部分依赖。'],
      ['BCNF 对决定因素的要求是什么？', ['必须是普通属性', '必须是超键', '必须是外键', '必须是数字'], 1, 'BCNF 要求每个非平凡依赖的决定因素为超键。']
    ]
  }
]
