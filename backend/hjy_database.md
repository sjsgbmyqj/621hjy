<!--
姓名：胡家瑜 | 学号：24001010621 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-->

# 数据库记录

> 每次建表、改表或插入数据后，按执行顺序在文件末尾追加对应 SQL 语句（含测试数据的 INSERT），禁止覆盖已有内容。仅凭本文件即可在新机器上完整重建数据库。

## 追加格式

```sql
-- 修改时间：yyyy-mm-dd
CREATE DATABASE IF NOT EXISTS hjy_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hjy_db;
CREATE TABLE hjy_xxx (...);
INSERT INTO hjy_xxx (...) VALUES (...), (...);
```

## 执行记录

## 修改时间：2026-12-07

`sql
-- 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek
CREATE DATABASE IF NOT EXISTS hjy_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hjy_db;

CREATE TABLE IF NOT EXISTS hjy_category (
  hjy_id INT PRIMARY KEY AUTO_INCREMENT,
  hjy_name VARCHAR(50) NOT NULL UNIQUE,
  hjy_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS hjy_movie (
  hjy_id INT PRIMARY KEY AUTO_INCREMENT,
  hjy_title VARCHAR(255) NOT NULL,
  hjy_original_title VARCHAR(255),
  hjy_category_id INT NOT NULL,
  hjy_director VARCHAR(255),
  hjy_actors VARCHAR(500),
  hjy_region VARCHAR(100),
  hjy_language VARCHAR(100),
  hjy_release_date DATE,
  hjy_duration INT,
  hjy_rating DECIMAL(3,1) DEFAULT 0,
  hjy_rating_count INT DEFAULT 0,
  hjy_description TEXT,
  hjy_cover_image VARCHAR(255),
  hjy_is_hot TINYINT DEFAULT 0,
  hjy_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_hjy_movie_category FOREIGN KEY (hjy_category_id) REFERENCES hjy_category(hjy_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS hjy_user (
  hjy_id INT PRIMARY KEY AUTO_INCREMENT,
  hjy_username VARCHAR(50) NOT NULL UNIQUE,
  hjy_password VARCHAR(255) NOT NULL,
  hjy_email VARCHAR(100),
  hjy_avatar VARCHAR(255),
  hjy_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS hjy_comment (
  hjy_id INT PRIMARY KEY AUTO_INCREMENT,
  hjy_movie_id INT NOT NULL,
  hjy_user_id INT NOT NULL,
  hjy_content TEXT,
  hjy_rating TINYINT DEFAULT 5,
  hjy_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_hjy_comment_movie FOREIGN KEY (hjy_movie_id) REFERENCES hjy_movie(hjy_id),
  CONSTRAINT fk_hjy_comment_user FOREIGN KEY (hjy_user_id) REFERENCES hjy_user(hjy_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS hjy_behavior (
  hjy_id INT PRIMARY KEY AUTO_INCREMENT,
  hjy_user_id INT NOT NULL,
  hjy_movie_id INT NOT NULL,
  hjy_action_type ENUM('want','collect','watched') NOT NULL,
  hjy_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_hjy_behavior_user FOREIGN KEY (hjy_user_id) REFERENCES hjy_user(hjy_id),
  CONSTRAINT fk_hjy_behavior_movie FOREIGN KEY (hjy_movie_id) REFERENCES hjy_movie(hjy_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 分类测试数据
INSERT INTO hjy_category (hjy_id, hjy_name) VALUES
(1,'剧情'),(2,'爱情'),(3,'喜剧'),(4,'动作'),(5,'科幻'),(6,'动画'),(7,'悬疑'),(8,'犯罪'),(9,'冒险'),(10,'奇幻');

-- 用户测试数据（密码均为 123456 的 scrypt 哈希）
INSERT INTO hjy_user (hjy_id, hjy_username, hjy_password, hjy_email, hjy_avatar) VALUES
(1,'hujiayu','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','hujiayu@example.com',''),
(2,'zhangsan','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','zhangsan@example.com',''),
(3,'lisi','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','lisi@example.com',''),
(4,'wangwu','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','wangwu@example.com',''),
(5,'movie_fan','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','movie_fan@example.com',''),
(6,'film_lover','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','film_lover@example.com',''),
(7,'douban_user','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','douban_user@example.com',''),
(8,'admin','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','admin@example.com','');

-- 电影测试数据
INSERT INTO hjy_movie (hjy_id, hjy_title, hjy_original_title, hjy_category_id, hjy_director, hjy_actors, hjy_region, hjy_language, hjy_release_date, hjy_duration, hjy_rating, hjy_rating_count, hjy_description, hjy_cover_image, hjy_is_hot, hjy_created_at) VALUES
(1,'肖申克的救赎','The Shawshank Redemption',1,'弗兰克·德拉邦特','蒂姆·罗宾斯,摩根·弗里曼','美国','英语','1994-09-10',142,9.7,2680000,'银行家安迪被误判入狱，在肖申克监狱中凭借智慧与希望实现自我救赎的经典故事。','images/hjy_poster_1.svg',1,'2026-11-20 10:00:00'),
(2,'霸王别姬','Farewell My Concubine',1,'陈凯歌','张国荣,张丰毅,巩俐','中国大陆/中国香港','汉语普通话','1993-01-01',171,9.6,1980000,'两位京剧伶人半个世纪的悲欢离合，一部跨越时代的华语影史经典。','images/hjy_poster_2.svg',1,'2026-11-22 10:00:00'),
(3,'阿甘正传','Forrest Gump',1,'罗伯特·泽米吉斯','汤姆·汉克斯,罗宾·怀特','美国','英语','1994-06-23',142,9.5,2000000,'智商不高却心地善良的阿甘，用奔跑串联起美国几十年的历史变迁。','images/hjy_poster_3.svg',0,'2026-11-25 10:00:00'),
(4,'泰坦尼克号','Titanic',2,'詹姆斯·卡梅隆','莱昂纳多·迪卡普里奥,凯特·温斯莱特','美国','英语','1997-12-19',194,9.4,1650000,'穷画家杰克与贵族少女露丝在泰坦尼克号上展开跨越阶层的生死爱恋。','images/hjy_poster_4.svg',1,'2026-11-28 10:00:00'),
(5,'你的名字。','君の名は。',2,'新海诚','神木隆之介,上白石萌音','日本','日语','2016-08-26',106,8.5,1350000,'互换身体的少年少女跨越时空与灾难，寻找彼此名字的浪漫奇幻故事。','images/hjy_poster_5.svg',0,'2026-12-01 10:00:00'),
(6,'唐人街探案3','Detective Chinatown 3',3,'陈思诚','王宝强,刘昊然','中国大陆','汉语普通话','2021-02-12',136,6.7,780000,'唐仁与秦风在东京卷入离奇案件，抽丝剥茧揭开真相的爆笑探案。','images/hjy_poster_6.svg',0,'2026-12-02 10:00:00'),
(7,'复仇者联盟4：终局之战','Avengers: Endgame',4,'安东尼·罗素,乔·罗素','小罗伯特·唐尼,克里斯·埃文斯','美国','英语','2019-04-24',181,8.5,2100000,'复仇者联盟集结穿越时空，为逆转灭霸响指带来的灾难发起终局之战。','images/hjy_poster_7.svg',1,'2026-12-03 10:00:00'),
(8,'流浪地球2','The Wandering Earth II',5,'郭帆','吴京,刘德华,李雪健','中国大陆','汉语普通话','2023-01-22',173,8.3,980000,'太阳危机迫近，人类为拯救地球而推动行星发动机计划的前传史诗。','images/hjy_poster_8.svg',1,'2026-12-04 10:00:00'),
(9,'星际穿越','Interstellar',5,'克里斯托弗·诺兰','马修·麦康纳,安妮·海瑟薇','美国','英语','2014-11-07',169,9.4,1750000,'前宇航员库珀穿越虫洞寻找人类新家园，爱与时间在宇宙中交织。','images/hjy_poster_1.svg',0,'2026-12-05 10:00:00'),
(10,'千与千寻','千と千尋の神隠し',6,'宫崎骏','柊瑠美,入野自由','日本','日语','2001-07-20',125,9.4,2450000,'少女千寻误入神灵世界，在汤屋中成长并拯救父母，宫崎骏代表作。','images/hjy_poster_2.svg',1,'2026-12-05 10:00:00'),
(11,'疯狂动物城','Zootopia',6,'拜伦·霍华德,瑞奇·摩尔','金妮弗·古德温,杰森·贝特曼','美国','英语','2016-03-04',109,9.2,1380000,'兔子警官朱迪与狐狸尼克联手侦破动物城阴谋的欢乐冒险。','images/hjy_poster_3.svg',0,'2026-12-06 10:00:00'),
(12,'哪吒之魔童降世','Ne Zha',6,'饺子','吕艳婷,囧森瑟夫','中国大陆','汉语普通话','2019-07-26',110,8.4,1200000,'魔童哪吒逆天改命，我命由我不由天的国产动画里程碑。','images/hjy_poster_4.svg',1,'2026-12-06 10:00:00'),
(13,'盗梦空间','Inception',7,'克里斯托弗·诺兰','莱昂纳多·迪卡普里奥,约瑟夫·高登-莱维特','美国/英国','英语','2010-07-16',148,9.4,1900000,'造梦师柯布潜入多层梦境植入思想，虚实难辨的烧脑科幻悬疑。','images/hjy_poster_5.svg',0,'2026-12-07 10:00:00'),
(14,'无间道','Infernal Affairs',8,'刘伟强,麦兆辉','刘德华,梁朝伟','中国香港','粤语','2002-12-12',101,9.3,900000,'警匪双方各安插卧底，天台对峙成就港产警匪片巅峰。','images/hjy_poster_6.svg',0,'2026-12-07 10:00:00'),
(15,'这个杀手不太冷','Léon',8,'吕克·贝松','让·雷诺,娜塔莉·波特曼','法国','法语/英语','1994-09-14',110,9.4,1550000,'杀手莱昂与少女玛蒂尔达相依为命，冷酷与温情交织的经典。','images/hjy_poster_7.svg',0,'2026-12-07 10:00:00'),
(16,'指环王3：王者无敌','The Lord of the Rings: The Return of the King',9,'彼得·杰克逊','伊利亚·伍德,维果·莫腾森','美国/新西兰','英语','2003-12-17',201,9.3,1280000,'魔戒远征队迎来最终决战，中土世界的史诗终章。','images/hjy_poster_8.svg',0,'2026-12-07 10:00:00'),
(17,'哈利·波特与魔法石','Harry Potter and the Sorcerer''s Stone',10,'克里斯·哥伦布','丹尼尔·雷德克里夫,艾玛·沃森','美国/英国','英语','2001-11-16',152,9.2,1320000,'哈利·波特初入霍格沃茨，开启魔法世界的奇妙冒险。','images/hjy_poster_1.svg',0,'2026-12-07 10:00:00');

-- 评论测试数据
INSERT INTO hjy_comment (hjy_movie_id, hjy_user_id, hjy_content, hjy_rating, hjy_created_at) VALUES
(1,2,'希望让人自由，安迪用二十年凿开了命运的墙。',5,'2026-11-21 12:00:00'),
(1,3,'经典中的经典，每次看都有新的感触。',5,'2026-11-22 13:00:00'),
(2,4,'张国荣的程蝶衣，华语电影难以逾越的高峰。',5,'2026-11-23 14:00:00'),
(4,5,'杰克和露丝的爱情，看一次哭一次。',5,'2026-11-29 15:00:00'),
(5,6,'画面美到窒息，结局反转令人震撼。',4,'2026-12-02 16:00:00'),
(6,7,'笑点密集，推理部分稍弱但娱乐性很强。',3,'2026-12-03 17:00:00'),
(8,1,'国产科幻的里程碑，特效与格局都上了一个台阶。',4,'2026-12-05 18:00:00'),
(9,2,'诺兰把亲情讲到了宇宙尺度，震撼又温暖。',5,'2026-12-06 19:00:00'),
(10,3,'宫崎骏的想象力无人能及，千寻的成长历历在目。',5,'2026-12-06 20:00:00'),
(12,4,'我命由我不由天，国漫崛起的代表作。',4,'2026-12-07 09:00:00'),
(13,5,'多层梦境的设定太绝了，看完久久不能平静。',5,'2026-12-07 10:00:00'),
(14,6,'天台对决封神，港片的黄金年代。',5,'2026-12-07 11:00:00');

-- 用户行为测试数据（想看/收藏/看过）
INSERT INTO hjy_behavior (hjy_user_id, hjy_movie_id, hjy_action_type, hjy_created_at) VALUES
(1,13,'watched','2026-11-30 10:00:00'),
(1,9,'watched','2026-12-01 10:00:00'),
(1,8,'collect','2026-12-03 10:00:00'),
(1,10,'watched','2026-12-04 10:00:00'),
(1,14,'want','2026-12-06 10:00:00'),
(2,1,'watched','2026-11-21 10:00:00'),
(2,9,'collect','2026-12-02 10:00:00'),
(2,13,'collect','2026-12-05 10:00:00'),
(3,1,'collect','2026-11-22 10:00:00'),
(3,10,'watched','2026-12-06 10:00:00'),
(4,12,'watched','2026-11-25 10:00:00'),
(5,4,'collect','2026-11-29 10:00:00'),
(6,5,'collect','2026-12-02 10:00:00'),
(7,6,'watched','2026-12-03 10:00:00');
`

## 2026-12-07 更新电影封面为本地官方海报（下载自豆瓣）

```sql
-- 将封面字段统一指向本地下载的官方海报 jpg
UPDATE hjy_movie SET hjy_cover_image = CONCAT('images/hjy_poster_', hjy_id, '.jpg');
```

