-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: hjy_db
-- ------------------------------------------------------
-- Server version	8.1.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `hjy_behavior`
--

DROP TABLE IF EXISTS `hjy_behavior`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hjy_behavior` (
  `hjy_id` int NOT NULL AUTO_INCREMENT,
  `hjy_user_id` int NOT NULL,
  `hjy_movie_id` int NOT NULL,
  `hjy_action_type` enum('want','collect','watched') NOT NULL,
  `hjy_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`hjy_id`),
  KEY `fk_hjy_behavior_user` (`hjy_user_id`),
  KEY `fk_hjy_behavior_movie` (`hjy_movie_id`),
  CONSTRAINT `fk_hjy_behavior_movie` FOREIGN KEY (`hjy_movie_id`) REFERENCES `hjy_movie` (`hjy_id`),
  CONSTRAINT `fk_hjy_behavior_user` FOREIGN KEY (`hjy_user_id`) REFERENCES `hjy_user` (`hjy_id`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hjy_behavior`
--

LOCK TABLES `hjy_behavior` WRITE;
/*!40000 ALTER TABLE `hjy_behavior` DISABLE KEYS */;
INSERT INTO `hjy_behavior` VALUES (1,1,13,'watched','2026-11-30 10:00:00'),(2,1,9,'watched','2026-12-01 10:00:00'),(3,1,8,'collect','2026-12-03 10:00:00'),(4,1,10,'watched','2026-12-04 10:00:00'),(5,1,14,'want','2026-12-06 10:00:00'),(6,2,1,'watched','2026-11-21 10:00:00'),(7,2,9,'collect','2026-12-02 10:00:00'),(8,2,13,'collect','2026-12-05 10:00:00'),(9,3,1,'collect','2026-11-22 10:00:00'),(10,3,10,'watched','2026-12-06 10:00:00'),(11,4,12,'watched','2026-11-25 10:00:00'),(12,5,4,'collect','2026-11-29 10:00:00'),(13,6,5,'collect','2026-12-02 10:00:00'),(14,7,6,'watched','2026-12-03 10:00:00'),(31,9,1,'want','2026-12-10 15:33:02'),(32,9,2,'watched','2026-12-10 15:34:47'),(34,9,10,'collect','2026-12-10 15:34:54'),(37,9,11,'collect','2026-12-10 15:35:00'),(38,9,11,'watched','2026-12-10 15:35:01'),(40,9,12,'collect','2026-12-10 15:35:04'),(42,9,12,'watched','2026-12-10 15:35:17'),(43,9,10,'watched','2026-12-10 15:35:21'),(44,9,15,'want','2026-12-10 15:36:00');
/*!40000 ALTER TABLE `hjy_behavior` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hjy_category`
--

DROP TABLE IF EXISTS `hjy_category`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hjy_category` (
  `hjy_id` int NOT NULL AUTO_INCREMENT,
  `hjy_name` varchar(50) NOT NULL,
  `hjy_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`hjy_id`),
  UNIQUE KEY `hjy_name` (`hjy_name`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hjy_category`
--

LOCK TABLES `hjy_category` WRITE;
/*!40000 ALTER TABLE `hjy_category` DISABLE KEYS */;
INSERT INTO `hjy_category` VALUES (1,'剧情','2026-12-07 14:50:30'),(2,'爱情','2026-12-07 14:50:30'),(3,'喜剧','2026-12-07 14:50:30'),(4,'动作','2026-12-07 14:50:30'),(5,'科幻','2026-12-07 14:50:30'),(6,'动画','2026-12-07 14:50:30'),(7,'悬疑','2026-12-07 14:50:30'),(8,'犯罪','2026-12-07 14:50:30'),(9,'冒险','2026-12-07 14:50:30'),(10,'奇幻','2026-12-07 14:50:30');
/*!40000 ALTER TABLE `hjy_category` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hjy_comment`
--

DROP TABLE IF EXISTS `hjy_comment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hjy_comment` (
  `hjy_id` int NOT NULL AUTO_INCREMENT,
  `hjy_movie_id` int NOT NULL,
  `hjy_user_id` int NOT NULL,
  `hjy_content` text,
  `hjy_rating` tinyint DEFAULT '5',
  `hjy_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`hjy_id`),
  KEY `fk_hjy_comment_movie` (`hjy_movie_id`),
  KEY `fk_hjy_comment_user` (`hjy_user_id`),
  CONSTRAINT `fk_hjy_comment_movie` FOREIGN KEY (`hjy_movie_id`) REFERENCES `hjy_movie` (`hjy_id`),
  CONSTRAINT `fk_hjy_comment_user` FOREIGN KEY (`hjy_user_id`) REFERENCES `hjy_user` (`hjy_id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hjy_comment`
--

LOCK TABLES `hjy_comment` WRITE;
/*!40000 ALTER TABLE `hjy_comment` DISABLE KEYS */;
INSERT INTO `hjy_comment` VALUES (1,1,2,'希望让人自由，安迪用二十年凿开了命运的墙。',5,'2026-11-21 12:00:00'),(2,1,3,'经典中的经典，每次看都有新的感触。',5,'2026-11-22 13:00:00'),(3,2,4,'张国荣的程蝶衣，华语电影难以逾越的高峰。',5,'2026-11-23 14:00:00'),(4,4,5,'杰克和露丝的爱情，看一次哭一次。',5,'2026-11-29 15:00:00'),(5,5,6,'画面美到窒息，结局反转令人震撼。',4,'2026-12-02 16:00:00'),(6,6,7,'笑点密集，推理部分稍弱但娱乐性很强。',3,'2026-12-03 17:00:00'),(7,8,1,'国产科幻的里程碑，特效与格局都上了一个台阶。',4,'2026-12-05 18:00:00'),(8,9,2,'诺兰把亲情讲到了宇宙尺度，震撼又温暖。',5,'2026-12-06 19:00:00'),(9,10,3,'宫崎骏的想象力无人能及，千寻的成长历历在目。',5,'2026-12-06 20:00:00'),(10,12,4,'我命由我不由天，国漫崛起的代表作。',4,'2026-12-07 09:00:00'),(11,13,5,'多层梦境的设定太绝了，看完久久不能平静。',5,'2026-12-07 10:00:00'),(12,14,6,'天台对决封神，港片的黄金年代。',5,'2026-12-07 11:00:00'),(13,1,9,'666',5,'2026-12-07 15:34:46');
/*!40000 ALTER TABLE `hjy_comment` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hjy_movie`
--

DROP TABLE IF EXISTS `hjy_movie`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hjy_movie` (
  `hjy_id` int NOT NULL AUTO_INCREMENT,
  `hjy_title` varchar(255) NOT NULL,
  `hjy_original_title` varchar(255) DEFAULT NULL,
  `hjy_category_id` int NOT NULL,
  `hjy_director` varchar(255) DEFAULT NULL,
  `hjy_actors` varchar(500) DEFAULT NULL,
  `hjy_region` varchar(100) DEFAULT NULL,
  `hjy_language` varchar(100) DEFAULT NULL,
  `hjy_release_date` date DEFAULT NULL,
  `hjy_duration` int DEFAULT NULL,
  `hjy_rating` decimal(3,1) DEFAULT '0.0',
  `hjy_rating_count` int DEFAULT '0',
  `hjy_description` text,
  `hjy_cover_image` varchar(255) DEFAULT NULL,
  `hjy_is_hot` tinyint DEFAULT '0',
  `hjy_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`hjy_id`),
  KEY `fk_hjy_movie_category` (`hjy_category_id`),
  CONSTRAINT `fk_hjy_movie_category` FOREIGN KEY (`hjy_category_id`) REFERENCES `hjy_category` (`hjy_id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hjy_movie`
--

LOCK TABLES `hjy_movie` WRITE;
/*!40000 ALTER TABLE `hjy_movie` DISABLE KEYS */;
INSERT INTO `hjy_movie` VALUES (1,'肖申克的救赎','The Shawshank Redemption',1,'弗兰克·德拉邦特','蒂姆·罗宾斯,摩根·弗里曼','美国','英语','1994-09-10',142,9.7,2680000,'银行家安迪被误判入狱，在肖申克监狱中凭借智慧与希望实现自我救赎的经典故事。','images/hjy_poster_1.jpg',1,'2026-11-20 10:00:00'),(2,'霸王别姬','Farewell My Concubine',1,'陈凯歌','张国荣,张丰毅,巩俐','中国大陆/中国香港','汉语普通话','1993-01-01',171,9.6,1980000,'两位京剧伶人半个世纪的悲欢离合，一部跨越时代的华语影史经典。','images/hjy_poster_2.jpg',1,'2026-11-22 10:00:00'),(3,'阿甘正传','Forrest Gump',1,'罗伯特·泽米吉斯','汤姆·汉克斯,罗宾·怀特','美国','英语','1994-06-23',142,9.5,2000000,'智商不高却心地善良的阿甘，用奔跑串联起美国几十年的历史变迁。','images/hjy_poster_3.jpg',0,'2026-11-25 10:00:00'),(4,'泰坦尼克号','Titanic',2,'詹姆斯·卡梅隆','莱昂纳多·迪卡普里奥,凯特·温斯莱特','美国','英语','1997-12-19',194,9.4,1650000,'穷画家杰克与贵族少女露丝在泰坦尼克号上展开跨越阶层的生死爱恋。','images/hjy_poster_4.jpg',1,'2026-11-28 10:00:00'),(5,'你的名字。','君の名は。',2,'新海诚','神木隆之介,上白石萌音','日本','日语','2016-08-26',106,8.5,1350000,'互换身体的少年少女跨越时空与灾难，寻找彼此名字的浪漫奇幻故事。','images/hjy_poster_5.jpg',0,'2026-12-01 10:00:00'),(6,'唐人街探案3','Detective Chinatown 3',3,'陈思诚','王宝强,刘昊然','中国大陆','汉语普通话','2021-02-12',136,6.7,780000,'唐仁与秦风在东京卷入离奇案件，抽丝剥茧揭开真相的爆笑探案。','images/hjy_poster_6.jpg',0,'2026-12-02 10:00:00'),(7,'复仇者联盟4：终局之战','Avengers: Endgame',4,'安东尼·罗素,乔·罗素','小罗伯特·唐尼,克里斯·埃文斯','美国','英语','2019-04-24',181,8.5,2100000,'复仇者联盟集结穿越时空，为逆转灭霸响指带来的灾难发起终局之战。','images/hjy_poster_7.jpg',1,'2026-12-03 10:00:00'),(8,'流浪地球2','The Wandering Earth II',5,'郭帆','吴京,刘德华,李雪健','中国大陆','汉语普通话','2023-01-22',173,8.3,980000,'太阳危机迫近，人类为拯救地球而推动行星发动机计划的前传史诗。','images/hjy_poster_8.jpg',1,'2026-12-04 10:00:00'),(9,'星际穿越','Interstellar',5,'克里斯托弗·诺兰','马修·麦康纳,安妮·海瑟薇','美国','英语','2014-11-07',169,9.4,1750000,'前宇航员库珀穿越虫洞寻找人类新家园，爱与时间在宇宙中交织。','images/hjy_poster_9.jpg',0,'2026-12-05 10:00:00'),(10,'千与千寻','千と千尋の神隠し',6,'宫崎骏','柊瑠美,入野自由','日本','日语','2001-07-20',125,9.4,2450000,'少女千寻误入神灵世界，在汤屋中成长并拯救父母，宫崎骏代表作。','images/hjy_poster_10.jpg',1,'2026-12-05 10:00:00'),(11,'疯狂动物城','Zootopia',6,'拜伦·霍华德,瑞奇·摩尔','金妮弗·古德温,杰森·贝特曼','美国','英语','2016-03-04',109,9.2,1380000,'兔子警官朱迪与狐狸尼克联手侦破动物城阴谋的欢乐冒险。','images/hjy_poster_11.jpg',0,'2026-12-06 10:00:00'),(12,'哪吒之魔童降世','Ne Zha',6,'饺子','吕艳婷,囧森瑟夫','中国大陆','汉语普通话','2019-07-26',110,8.4,1200000,'魔童哪吒逆天改命，我命由我不由天的国产动画里程碑。','images/hjy_poster_12.jpg',1,'2026-12-06 10:00:00'),(13,'盗梦空间','Inception',7,'克里斯托弗·诺兰','莱昂纳多·迪卡普里奥,约瑟夫·高登-莱维特','美国/英国','英语','2010-07-16',148,9.4,1900000,'造梦师柯布潜入多层梦境植入思想，虚实难辨的烧脑科幻悬疑。','images/hjy_poster_13.jpg',0,'2026-12-07 10:00:00'),(14,'无间道','Infernal Affairs',8,'刘伟强,麦兆辉','刘德华,梁朝伟','中国香港','粤语','2002-12-12',101,9.3,900000,'警匪双方各安插卧底，天台对峙成就港产警匪片巅峰。','images/hjy_poster_14.jpg',0,'2026-12-07 10:00:00'),(15,'这个杀手不太冷','Léon',8,'吕克·贝松','让·雷诺,娜塔莉·波特曼','法国','法语/英语','1994-09-14',110,9.4,1550000,'杀手莱昂与少女玛蒂尔达相依为命，冷酷与温情交织的经典。','images/hjy_poster_15.jpg',0,'2026-12-07 10:00:00'),(16,'指环王3：王者无敌','The Lord of the Rings: The Return of the King',9,'彼得·杰克逊','伊利亚·伍德,维果·莫腾森','美国/新西兰','英语','2003-12-17',201,9.3,1280000,'魔戒远征队迎来最终决战，中土世界的史诗终章。','images/hjy_poster_16.jpg',0,'2026-12-07 10:00:00'),(17,'哈利·波特与魔法石','Harry Potter and the Sorcerer\'s Stone',10,'克里斯·哥伦布','丹尼尔·雷德克里夫,艾玛·沃森','美国/英国','英语','2001-11-16',152,9.2,1320000,'哈利·波特初入霍格沃茨，开启魔法世界的奇妙冒险。','images/hjy_poster_17.jpg',0,'2026-12-07 10:00:00');
/*!40000 ALTER TABLE `hjy_movie` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hjy_user`
--

DROP TABLE IF EXISTS `hjy_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hjy_user` (
  `hjy_id` int NOT NULL AUTO_INCREMENT,
  `hjy_username` varchar(50) NOT NULL,
  `hjy_password` varchar(255) NOT NULL,
  `hjy_email` varchar(100) DEFAULT NULL,
  `hjy_avatar` varchar(255) DEFAULT NULL,
  `hjy_created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`hjy_id`),
  UNIQUE KEY `hjy_username` (`hjy_username`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hjy_user`
--

LOCK TABLES `hjy_user` WRITE;
/*!40000 ALTER TABLE `hjy_user` DISABLE KEYS */;
INSERT INTO `hjy_user` VALUES (1,'hujiayu','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','hujiayu@example.com','','2026-12-07 14:50:30'),(2,'zhangsan','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','zhangsan@example.com','','2026-12-07 14:50:30'),(3,'lisi','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','lisi@example.com','','2026-12-07 14:50:30'),(4,'wangwu','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','wangwu@example.com','','2026-12-07 14:50:30'),(5,'movie_fan','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','movie_fan@example.com','','2026-12-07 14:50:30'),(6,'film_lover','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','film_lover@example.com','','2026-12-07 14:50:30'),(7,'douban_user','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','douban_user@example.com','','2026-12-07 14:50:30'),(8,'admin','256a49986a12beb0dfb81472fe32ba7b:181c0222825f8be0ce89859de5787a9a976afbe3278607646d181aa86660bdd66aa1e4afa5f15dd630849de799aa9cfae64fdb942f920725980d9048bcb9e873','admin@example.com','','2026-12-07 14:50:30'),(9,'hjy','0f67683b2fe16ab489c4e69125f02a05:03541dfca49086f5f21eb7d6276d6fed20cbeb7643e89112db8a1f35ea76378e0e8b42b253ad21ac015e618b07f689ac4c4f62859b3b00d380d85bbf59d37371','2075677138@qq.com',NULL,'2026-12-07 15:34:15');
/*!40000 ALTER TABLE `hjy_user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-16 23:43:45
