-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: localhost    Database: librarydb
-- ------------------------------------------------------
-- Server version	8.0.42

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `auth_group`
--

DROP TABLE IF EXISTS `auth_group`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group`
--

LOCK TABLES `auth_group` WRITE;
/*!40000 ALTER TABLE `auth_group` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_group_permissions`
--

DROP TABLE IF EXISTS `auth_group_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group_permissions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `group_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_group_permissions_group_id_permission_id_0cd325b0_uniq` (`group_id`,`permission_id`),
  KEY `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` (`permission_id`),
  CONSTRAINT `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `auth_group_permissions_group_id_b120cbf9_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group_permissions`
--

LOCK TABLES `auth_group_permissions` WRITE;
/*!40000 ALTER TABLE `auth_group_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_permission`
--

DROP TABLE IF EXISTS `auth_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_permission` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `content_type_id` int NOT NULL,
  `codename` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_permission_content_type_id_codename_01ab375a_uniq` (`content_type_id`,`codename`),
  CONSTRAINT `auth_permission_content_type_id_2f476e4b_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=89 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_permission`
--

LOCK TABLES `auth_permission` WRITE;
/*!40000 ALTER TABLE `auth_permission` DISABLE KEYS */;
INSERT INTO `auth_permission` VALUES (1,'Can add log entry',1,'add_logentry'),(2,'Can change log entry',1,'change_logentry'),(3,'Can delete log entry',1,'delete_logentry'),(4,'Can view log entry',1,'view_logentry'),(5,'Can add permission',2,'add_permission'),(6,'Can change permission',2,'change_permission'),(7,'Can delete permission',2,'delete_permission'),(8,'Can view permission',2,'view_permission'),(9,'Can add group',3,'add_group'),(10,'Can change group',3,'change_group'),(11,'Can delete group',3,'delete_group'),(12,'Can view group',3,'view_group'),(13,'Can add content type',4,'add_contenttype'),(14,'Can change content type',4,'change_contenttype'),(15,'Can delete content type',4,'delete_contenttype'),(16,'Can view content type',4,'view_contenttype'),(17,'Can add session',5,'add_session'),(18,'Can change session',5,'change_session'),(19,'Can delete session',5,'delete_session'),(20,'Can view session',5,'view_session'),(21,'Can add author',6,'add_author'),(22,'Can change author',6,'change_author'),(23,'Can delete author',6,'delete_author'),(24,'Can view author',6,'view_author'),(25,'Can add category',7,'add_category'),(26,'Can change category',7,'change_category'),(27,'Can delete category',7,'delete_category'),(28,'Can view category',7,'view_category'),(29,'Can add publisher',8,'add_publisher'),(30,'Can change publisher',8,'change_publisher'),(31,'Can delete publisher',8,'delete_publisher'),(32,'Can view publisher',8,'view_publisher'),(33,'Can add user',9,'add_user'),(34,'Can change user',9,'change_user'),(35,'Can delete user',9,'delete_user'),(36,'Can view user',9,'view_user'),(37,'Can add book',10,'add_book'),(38,'Can change book',10,'change_book'),(39,'Can delete book',10,'delete_book'),(40,'Can view book',10,'view_book'),(41,'Can add borrow record',11,'add_borrowrecord'),(42,'Can change borrow record',11,'change_borrowrecord'),(43,'Can delete borrow record',11,'delete_borrowrecord'),(44,'Can view borrow record',11,'view_borrowrecord'),(45,'Can add fine receipt',12,'add_finereceipt'),(46,'Can change fine receipt',12,'change_finereceipt'),(47,'Can delete fine receipt',12,'delete_finereceipt'),(48,'Can view fine receipt',12,'view_finereceipt'),(49,'Can add reservation',13,'add_reservation'),(50,'Can change reservation',13,'change_reservation'),(51,'Can delete reservation',13,'delete_reservation'),(52,'Can view reservation',13,'view_reservation'),(53,'Can add borrow rule',14,'add_borrowrule'),(54,'Can change borrow rule',14,'change_borrowrule'),(55,'Can delete borrow rule',14,'delete_borrowrule'),(56,'Can view borrow rule',14,'view_borrowrule'),(57,'Can add Token',15,'add_token'),(58,'Can change Token',15,'change_token'),(59,'Can delete Token',15,'delete_token'),(60,'Can view Token',15,'view_token'),(61,'Can add Token',16,'add_tokenproxy'),(62,'Can change Token',16,'change_tokenproxy'),(63,'Can delete Token',16,'delete_tokenproxy'),(64,'Can view Token',16,'view_tokenproxy'),(65,'Can add application',17,'add_application'),(66,'Can change application',17,'change_application'),(67,'Can delete application',17,'delete_application'),(68,'Can view application',17,'view_application'),(69,'Can add access token',18,'add_accesstoken'),(70,'Can change access token',18,'change_accesstoken'),(71,'Can delete access token',18,'delete_accesstoken'),(72,'Can view access token',18,'view_accesstoken'),(73,'Can add grant',19,'add_grant'),(74,'Can change grant',19,'change_grant'),(75,'Can delete grant',19,'delete_grant'),(76,'Can view grant',19,'view_grant'),(77,'Can add refresh token',20,'add_refreshtoken'),(78,'Can change refresh token',20,'change_refreshtoken'),(79,'Can delete refresh token',20,'delete_refreshtoken'),(80,'Can view refresh token',20,'view_refreshtoken'),(81,'Can add id token',21,'add_idtoken'),(82,'Can change id token',21,'change_idtoken'),(83,'Can delete id token',21,'delete_idtoken'),(84,'Can view id token',21,'view_idtoken'),(85,'Can add device grant',22,'add_devicegrant'),(86,'Can change device grant',22,'change_devicegrant'),(87,'Can delete device grant',22,'delete_devicegrant'),(88,'Can view device grant',22,'view_devicegrant');
/*!40000 ALTER TABLE `auth_permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `authtoken_token`
--

DROP TABLE IF EXISTS `authtoken_token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `authtoken_token` (
  `key` varchar(40) NOT NULL,
  `created` datetime(6) NOT NULL,
  `user_id` int NOT NULL,
  PRIMARY KEY (`key`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `authtoken_token_user_id_35299eff_fk_elibrary_user_user_id` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `authtoken_token`
--

LOCK TABLES `authtoken_token` WRITE;
/*!40000 ALTER TABLE `authtoken_token` DISABLE KEYS */;
INSERT INTO `authtoken_token` VALUES ('087deb8bf283e36ab16c1f06c40d948a283f5949','2026-03-29 18:16:47.304895',54),('3d351413723b1e05904684d15ac9b0e3b068a17b','2026-03-30 07:06:30.758478',17),('8176f69182cb84d498498e6a6b375f6fa1ab54aa','2026-03-29 17:31:06.441071',1),('824f3812d5462918366dde92cdc0da33ad30abaf','2026-04-06 07:47:34.119744',2),('87a6efcace5d8553d9f6883fde0ebbccb62ccbe8','2026-03-29 17:59:57.339901',4),('ac035785c8c8cbb2ecf6a0b2371fe689e78a7408','2026-03-29 19:05:21.344533',13);
/*!40000 ALTER TABLE `authtoken_token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `book_author`
--

DROP TABLE IF EXISTS `book_author`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `book_author` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `book_id` int NOT NULL,
  `author_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `BOOK_AUTHOR_book_id_author_id_b398643f_uniq` (`book_id`,`author_id`),
  KEY `BOOK_AUTHOR_author_id_73fd4c55_fk_elibrary_author_author_id` (`author_id`),
  CONSTRAINT `BOOK_AUTHOR_author_id_73fd4c55_fk_elibrary_author_author_id` FOREIGN KEY (`author_id`) REFERENCES `elibrary_author` (`author_id`),
  CONSTRAINT `BOOK_AUTHOR_book_id_be6ca9df_fk_elibrary_book_book_id` FOREIGN KEY (`book_id`) REFERENCES `elibrary_book` (`book_id`)
) ENGINE=InnoDB AUTO_INCREMENT=146 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `book_author`
--

LOCK TABLES `book_author` WRITE;
/*!40000 ALTER TABLE `book_author` DISABLE KEYS */;
INSERT INTO `book_author` VALUES (1,1,17),(2,1,29),(3,2,9),(4,2,30),(6,3,6),(5,3,29),(8,4,7),(7,4,28),(9,5,4),(10,5,5),(12,6,12),(11,6,19),(13,7,3),(14,8,29),(15,9,3),(16,9,7),(17,10,18),(18,11,10),(20,12,16),(19,12,24),(21,13,18),(22,13,26),(23,14,15),(25,15,16),(24,15,24),(26,16,2),(27,17,8),(28,18,15),(29,19,4),(30,20,16),(31,21,7),(32,21,15),(33,22,18),(34,22,22),(35,23,12),(36,24,22),(37,25,21),(39,26,2),(38,26,16),(40,27,17),(41,27,26),(42,28,25),(43,29,18),(44,29,21),(45,30,8),(46,31,12),(47,32,27),(48,33,1),(49,34,5),(51,35,14),(50,35,19),(52,36,9),(53,37,13),(54,37,22),(55,38,30),(56,39,19),(57,39,22),(58,40,4),(59,40,23),(60,41,14),(61,42,4),(62,43,18),(64,44,21),(63,44,29),(66,45,13),(65,45,26),(67,46,10),(68,47,20),(69,48,9),(71,49,2),(70,49,25),(73,50,6),(72,50,10),(74,51,17),(75,52,3),(76,53,12),(78,54,23),(77,54,25),(79,55,6),(80,56,10),(82,57,13),(81,57,24),(84,58,22),(83,58,28),(85,59,9),(86,60,3),(87,61,3),(88,62,1),(89,63,4),(90,63,21),(92,64,13),(91,64,18),(93,65,17),(94,66,17),(95,67,3),(96,68,19),(98,69,13),(97,69,26),(99,70,21),(100,70,29),(102,71,21),(101,71,25),(103,72,23),(104,73,6),(105,73,30),(106,74,10),(107,75,24),(108,76,24),(109,76,29),(110,77,5),(111,78,6),(112,79,16),(113,79,20),(114,80,12),(115,81,4),(116,81,15),(117,82,1),(119,83,10),(118,83,17),(120,84,20),(121,85,18),(122,86,8),(123,86,9),(124,87,17),(125,87,22),(126,88,13),(128,89,6),(127,89,17),(129,90,4),(130,91,24),(131,92,2),(132,92,28),(133,93,22),(135,94,6),(134,94,12),(136,95,16),(137,96,29),(138,96,30),(140,97,5),(139,97,13),(141,98,20),(142,98,30),(144,99,7),(143,99,12),(145,100,16);
/*!40000 ALTER TABLE `book_author` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_admin_log`
--

DROP TABLE IF EXISTS `django_admin_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_admin_log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `action_time` datetime(6) NOT NULL,
  `object_id` longtext,
  `object_repr` varchar(200) NOT NULL,
  `action_flag` smallint unsigned NOT NULL,
  `change_message` longtext NOT NULL,
  `content_type_id` int DEFAULT NULL,
  `user_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `django_admin_log_content_type_id_c4bce8eb_fk_django_co` (`content_type_id`),
  KEY `django_admin_log_user_id_c564eba6_fk_elibrary_user_user_id` (`user_id`),
  CONSTRAINT `django_admin_log_content_type_id_c4bce8eb_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`),
  CONSTRAINT `django_admin_log_user_id_c564eba6_fk_elibrary_user_user_id` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`),
  CONSTRAINT `django_admin_log_chk_1` CHECK ((`action_flag` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_admin_log`
--

LOCK TABLES `django_admin_log` WRITE;
/*!40000 ALTER TABLE `django_admin_log` DISABLE KEYS */;
/*!40000 ALTER TABLE `django_admin_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_content_type`
--

DROP TABLE IF EXISTS `django_content_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_content_type` (
  `id` int NOT NULL AUTO_INCREMENT,
  `app_label` varchar(100) NOT NULL,
  `model` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `django_content_type_app_label_model_76bd3d3b_uniq` (`app_label`,`model`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_content_type`
--

LOCK TABLES `django_content_type` WRITE;
/*!40000 ALTER TABLE `django_content_type` DISABLE KEYS */;
INSERT INTO `django_content_type` VALUES (1,'admin','logentry'),(3,'auth','group'),(2,'auth','permission'),(15,'authtoken','token'),(16,'authtoken','tokenproxy'),(4,'contenttypes','contenttype'),(6,'elibrary','author'),(10,'elibrary','book'),(11,'elibrary','borrowrecord'),(14,'elibrary','borrowrule'),(7,'elibrary','category'),(12,'elibrary','finereceipt'),(8,'elibrary','publisher'),(13,'elibrary','reservation'),(9,'elibrary','user'),(18,'oauth2_provider','accesstoken'),(17,'oauth2_provider','application'),(22,'oauth2_provider','devicegrant'),(19,'oauth2_provider','grant'),(21,'oauth2_provider','idtoken'),(20,'oauth2_provider','refreshtoken'),(5,'sessions','session');
/*!40000 ALTER TABLE `django_content_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_migrations`
--

DROP TABLE IF EXISTS `django_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_migrations` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `app` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `applied` datetime(6) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_migrations`
--

LOCK TABLES `django_migrations` WRITE;
/*!40000 ALTER TABLE `django_migrations` DISABLE KEYS */;
INSERT INTO `django_migrations` VALUES (1,'contenttypes','0001_initial','2026-03-12 09:17:02.472087'),(2,'contenttypes','0002_remove_content_type_name','2026-03-12 09:17:02.533142'),(3,'auth','0001_initial','2026-03-12 09:17:02.676079'),(4,'auth','0002_alter_permission_name_max_length','2026-03-12 09:17:02.707343'),(5,'auth','0003_alter_user_email_max_length','2026-03-12 09:17:02.711096'),(6,'auth','0004_alter_user_username_opts','2026-03-12 09:17:02.711096'),(7,'auth','0005_alter_user_last_login_null','2026-03-12 09:17:02.711096'),(8,'auth','0006_require_contenttypes_0002','2026-03-12 09:17:02.711096'),(9,'auth','0007_alter_validators_add_error_messages','2026-03-12 09:17:02.711096'),(10,'auth','0008_alter_user_username_max_length','2026-03-12 09:17:02.724849'),(11,'auth','0009_alter_user_last_name_max_length','2026-03-12 09:17:02.724849'),(12,'auth','0010_alter_group_name_max_length','2026-03-12 09:17:02.729452'),(13,'auth','0011_update_proxy_permissions','2026-03-12 09:17:02.740510'),(14,'auth','0012_alter_user_first_name_max_length','2026-03-12 09:17:02.740510'),(15,'elibrary','0001_initial','2026-03-12 09:17:03.353732'),(16,'admin','0001_initial','2026-03-12 09:17:03.437756'),(17,'admin','0002_logentry_remove_auto_add','2026-03-12 09:17:03.448656'),(18,'admin','0003_logentry_add_action_flag_choices','2026-03-12 09:17:03.457093'),(19,'sessions','0001_initial','2026-03-12 09:17:03.469340'),(20,'elibrary','0002_borrowrule','2026-03-19 17:09:16.793640'),(21,'authtoken','0001_initial','2026-03-29 17:23:33.288343'),(22,'authtoken','0002_auto_20160226_1747','2026-03-29 17:23:33.317813'),(23,'authtoken','0003_tokenproxy','2026-03-29 17:23:33.323402'),(24,'authtoken','0004_alter_tokenproxy_options','2026-03-29 17:23:33.330509'),(25,'elibrary','0003_user_address_user_avatar','2026-03-30 07:18:18.746947'),(26,'elibrary','0004_book_book_cover','2026-03-30 07:19:43.818393'),(27,'elibrary','0005_remove_borrowrule_admin','2026-04-12 06:30:16.258224'),(28,'oauth2_provider','0001_initial','2026-04-12 06:30:16.885231'),(29,'oauth2_provider','0002_auto_20190406_1805','2026-04-12 06:30:16.976477'),(30,'oauth2_provider','0003_auto_20201211_1314','2026-04-12 06:30:17.039281'),(31,'oauth2_provider','0004_auto_20200902_2022','2026-04-12 06:30:17.380584'),(32,'oauth2_provider','0005_auto_20211222_2352','2026-04-12 06:30:17.442477'),(33,'oauth2_provider','0006_alter_application_client_secret','2026-04-12 06:30:17.462130'),(34,'oauth2_provider','0007_application_post_logout_redirect_uris','2026-04-12 06:30:17.512061'),(35,'oauth2_provider','0008_alter_accesstoken_token','2026-04-12 06:30:17.515285'),(36,'oauth2_provider','0009_add_hash_client_secret','2026-04-12 06:30:17.591087'),(37,'oauth2_provider','0010_application_allowed_origins','2026-04-12 06:30:17.657970'),(38,'oauth2_provider','0011_refreshtoken_token_family','2026-04-12 06:30:17.697563'),(39,'oauth2_provider','0012_add_token_checksum','2026-04-12 06:30:17.977393'),(40,'oauth2_provider','0013_alter_application_authorization_grant_type_device','2026-04-12 06:30:18.078535'),(41,'elibrary','0006_alter_user_avatar','2026-04-12 09:55:27.943668'),(42,'elibrary','0007_alter_borrowrecord_status','2026-04-12 17:39:51.741396'),(43,'elibrary','0008_alter_reservation_status','2026-04-13 05:53:00.099390');
/*!40000 ALTER TABLE `django_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_session`
--

DROP TABLE IF EXISTS `django_session`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_session` (
  `session_key` varchar(40) NOT NULL,
  `session_data` longtext NOT NULL,
  `expire_date` datetime(6) NOT NULL,
  PRIMARY KEY (`session_key`),
  KEY `django_session_expire_date_a5c62663` (`expire_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_session`
--

LOCK TABLES `django_session` WRITE;
/*!40000 ALTER TABLE `django_session` DISABLE KEYS */;
INSERT INTO `django_session` VALUES ('814vhqtw7u1d8x7xhnf5pr7lxiwgy9lh','.eJxVjMsOwiAQRf-FtSEwpTxcuvcbyDAMUjU0Ke3K-O_apAvd3nPOfYmI21rj1nmJUxZnocXpd0tID247yHdst1nS3NZlSnJX5EG7vM6Zn5fD_Tuo2Ou39gUyFqM1jC4kh5p88AkIaAgFQYMxTGzdiJCtAaahJMWKyGvl2aJ4fwDmEDgl:1w5m8U:v7e0BelfBT1IOkZM0vDn-09GU5ffZ_gCHDC2F7nYuMc','2026-04-09 14:56:38.629641'),('uoe7k5jspfp8sfno042b4n9pjswuk645','.eJxVjMsOwiAQRf-FtSEwpTxcuvcbyDAMUjU0Ke3K-O_apAvd3nPOfYmI21rj1nmJUxZnocXpd0tID247yHdst1nS3NZlSnJX5EG7vM6Zn5fD_Tuo2Ou39gUyFqM1jC4kh5p88AkIaAgFQYMxTGzdiJCtAaahJMWKyGvl2aJ4fwDmEDgl:1wBoJE:RtHs-FvGZi85Hq44yofSjDQ8aIs7Uh7gtyahbG1t0U4','2026-04-26 06:28:40.130018');
/*!40000 ALTER TABLE `django_session` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_author`
--

DROP TABLE IF EXISTS `elibrary_author`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_author` (
  `author_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `bio` longtext,
  PRIMARY KEY (`author_id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_author`
--

LOCK TABLES `elibrary_author` WRITE;
/*!40000 ALTER TABLE `elibrary_author` DISABLE KEYS */;
INSERT INTO `elibrary_author` VALUES (1,'Bác Quang Nguyễn','Từ khiến được cũng trong đã bên. Đang để cái không làm nơi. Giống để tự đó đi cũng như.\nCủa chưa theo tôi bạn vậy.\nCái sau chỉ từ dưới vẫn vài làm. Nhưng có theo vẫn. Này cái có để.'),(2,'Dũng Đặng','Sau sẽ đi người. Trong vẫn người của.\nKhi như là. Của cái chưa từ nhiều đi đang.\nChưa về vài giống chỉ. Khi tự mà. Trong vì để của với.'),(3,'Ông Thành Trần','Hơn đi là cho của vẫn. Có để cho.\nTại chỉ hơn đã trong cái. Có sẽ bên về.\nMột giống trong vẫn. Lớn giống hoặc của bạn tại trong.'),(4,'Nhật Xuân Phạm','Để trong trong hơn. Để để cách nơi đang đang đến. Của bạn cho sau về.\nCủa để đến từ. Với chỉ mỗi theo tại hơn.\nĐiều nơi vẫn với các. Từng được trong có để hơn trong lớn.'),(5,'Bà Lâm Trần','Rất vì đi với hơn. Chỉ sẽ chỉ này khi vì hoặc.\nGiống nơi đúng đúng với này. Có cách một đang khiến tại.\nVậy có và thay cũng trong gần.'),(6,'Quý cô Nhật Nguyễn','Của sẽ vậy hơn dưới làm tôi. Cái thế thay vì từng đó.\nNhư cái vài được để hoặc. Của từ vì hoặc thay như nơi. Đúng này tại đi bạn về.'),(7,'Bác Tú Đặng','Nhiều thì đi và trong. Nơi thế bên giữa hơn thế. Làm giống từ hơn trong.\nTôi đang không nơi làm hơn mà. Đến điều hơn và như như tự.\nNhư thay và nhưng nhiều đó. Thay trong và lớn cách tại.'),(8,'Yến Phạm','Có thì bên điều như. Số đang này hơn. Được về và khi mỗi cho điều của.\nVới nhiều như để. Và nhưng tại. Số khi nếu cũng như vẫn của.'),(9,'Quang Bảo Mai','Chưa chỉ như điều dưới gần cho. Vẫn tại tại làm cách đến lớn. Theo gần đúng tại tại tự.\nDưới này tại gần. Của làm của gần theo. Như khi cách giữa từng. Nhiều giống thay để chỉ hơn số dưới.'),(10,'Thảo Hoàng','Cho từ như có. Nhiều tại cái của rất thay thay.\nĐúng từ với nào để để. Sau như theo này người làm bên nếu.\nCho như khi không các vậy khiến. Như cách vậy lớn của làm. Như để số không người.'),(11,'Ông Quang Hoàng','Đang hơn đó đến khiến chỉ một.\nTừ với có. Của tại bạn có như cái hơn.\nNhiều đến nếu giữa người. Như thì từng vẫn nơi từ thay lớn.\nĐã rất để để cũng số. Giống về từ để.'),(12,'Thảo Vũ','Được có thay cái như vì cho. Cái đi dưới như như.\nNhư bên vậy theo vì với tại người. Cũng trong có cho người rất. Tại tại tự các vậy. Mà đúng làm.'),(13,'Bác Phúc Dương','Trong tự theo cái. Hoặc có sau gần đến với gần tại. Giữa không bên từ với.\nCác điều vài là thay đã. Bạn từ số sau.\nBên bên bạn và giữa. Hoặc trong điều khi bạn sau.'),(14,'Chị Ánh Mai','Số rất chỉ. Chưa vẫn hơn không cũng.\nRất để chỉ và chưa giữa của. Của chỉ theo từ làm gần này không.\nGiữa của đúng như từ đến. Cách số đến vì. Hơn như vì chỉ tại.'),(15,'Hà Đặng','Đang nhưng hoặc cho giữa khiến. Về tại của như. Nơi đã như tại.\nSố thay sẽ vài. Điều cũng cho bạn trong thay. Nhưng nào với bạn hơn vậy bạn.\nĐể hơn vẫn này cho bạn. Thì với hơn đã.'),(16,'Chị Dương Nguyễn','Nhưng là thay hoặc cách nhưng. Gần cho dưới.\nCách từng và tôi đó gần như hoặc. Đến mà tự như. Giữa chỉ điều khiến như.\nTừ bên dưới không hơn. Nào vì như rất của tại mà gần. Và như bên lớn.'),(17,'Lâm Nguyễn','Từ như giống. Tôi hoặc là số đó giống. Theo vì đi giữa lớn dưới.\nCái từng vài không nơi đi. Cũng cái để.'),(18,'Hoàng Trần','Tôi đã như tự. Nhưng như giữa nơi thì các như.\nTrong tôi thế hơn với mỗi. Có từ hơn giữa một đó chỉ.\nNhư từ sẽ với tại.\nCũng chỉ vì một và. Sau như hơn và nào.'),(19,'Quý cô Duyên Đặng','Theo để tôi này gần theo. Giữa khiến mà từ tự. Là khiến vậy như được mà được dưới. Để thế tại có người có có của.\nTự là nhưng lớn làm. Để dưới vậy trong các nếu nếu. Có đến của.'),(20,'Bác Vũ Dương','Vẫn chỉ đã chỉ có vài của.\nCái tôi đang từ. Của cái nơi trong sau vẫn.\nĐi đi sau như nào vậy điều. Làm đến số vẫn vẫn.\nGiữa cũng mỗi về số số rất. Thế mà người tôi này hơn mỗi một. Gần này của lớn.'),(21,'Hà Trần','Có để trong như cũng tại. Đúng như mà nhưng để.\nVẫn vì cũng tôi nhiều từng. Tại nhiều về cái của từ lớn. Nào khi như như nhiều.\nCái như hơn nơi. Chỉ đã tự với.'),(22,'Cô Thảo Dương','Cũng lớn mà với được từng. Bạn có rất được bên.\nChưa người đến cho giữa sau. Sau khi như khiến cách vì.\nChỉ tôi nếu lớn nơi. Cũng đã đi như tôi người này tại. Để giữa giữa của vẫn và.'),(23,'Minh Mai','Điều của các cũng. Đó tại gần từng. Giữa của tại nào.\nTừ thế từng đang của và sau. Với một từ như.\nHơn để có sau. Giống giống từ. Nếu hơn thay đã chỉ được.'),(24,'Quý ông Vũ Bùi','Hoặc cho để lớn tự sẽ. Hơn cũng này sau. Như tại có không.\nVì tự với cũng về cho chỉ tự.\nLàm nhưng như nào như khiến giữa. Mỗi hơn được tại. Đã hơn sẽ đúng.'),(25,'Nhật Vũ','Tại giống là người cũng. Cũng nơi được và theo vậy nhiều. Vậy tại cũng không được khi.\nGiữa nhiều nhưng về. Và từ bạn không. Cũng hơn giống của. Để đó khi chưa tại theo hơn.'),(26,'Chị Ngọc Vũ','Từ với đi mà về. Và đúng mỗi dưới để bên vẫn.\nVới cái này bên. Sẽ theo để tôi.\nBạn sẽ cũng là đang. Nếu người khi vậy là nhiều. Nếu mỗi sẽ tại đó mà từng từ.\nGần vậy thì có. Mỗi cũng để.'),(27,'Chị Bảo Đặng','Có cũng với cũng với sẽ cách. Có của mỗi khiến từ hơn. Đang và trong cách điều.\nHơn chỉ số cho từng gần. Có vì để số. Sau nào hoặc đã. Giống hoặc gần về tại vẫn đó.'),(28,'Nhiên Vũ','Cho để cái dưới bên khi với.\nCái mỗi mỗi giữa đã với hơn vì. Với đã chưa có. Như giống được cho.\nTừng như như đang vì. Theo hơn trong với từ.\nĐang sau cũng vì nếu. Thì để dưới thì hơn.'),(29,'Quý cô Nhật Dương','Đó với được để này người bạn. Về của như sau cái mà người. Của điều vậy với với.\nVới giống khiến một.\nLàm sẽ một. Cũng là để người người. Đi như không thay hơn.'),(30,'Hải Tấn Nguyễn','Cái như tại về gần cho rất. Đã tại nhiều với tự điều nơi.\nĐó bên trong cũng của nơi vậy. Nơi dưới để.\nĐúng để giống làm của dưới. Bạn cho số được đang.');
/*!40000 ALTER TABLE `elibrary_author` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_book`
--

DROP TABLE IF EXISTS `elibrary_book`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_book` (
  `book_id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `isbn` varchar(20) DEFAULT NULL,
  `published_year` int DEFAULT NULL,
  `total_quantity` int NOT NULL,
  `avail_quantity` int NOT NULL,
  `category_id` int DEFAULT NULL,
  `publisher_id` int DEFAULT NULL,
  `book_cover` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`book_id`),
  UNIQUE KEY `isbn` (`isbn`),
  KEY `elibrary_book_category_id_f1a5e8e8_fk_elibrary_` (`category_id`),
  KEY `elibrary_book_publisher_id_43c90a45_fk_elibrary_` (`publisher_id`),
  CONSTRAINT `elibrary_book_category_id_f1a5e8e8_fk_elibrary_` FOREIGN KEY (`category_id`) REFERENCES `elibrary_category` (`category_id`),
  CONSTRAINT `elibrary_book_publisher_id_43c90a45_fk_elibrary_` FOREIGN KEY (`publisher_id`) REFERENCES `elibrary_publisher` (`publisher_id`)
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_book`
--

LOCK TABLES `elibrary_book` WRITE;
/*!40000 ALTER TABLE `elibrary_book` DISABLE KEYS */;
INSERT INTO `elibrary_book` VALUES (1,'Một trong hơn như từng cho','9781603797825',2006,4,0,8,5,'image/upload/https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(2,'Hoặc số chỉ','9781307141962',1990,10,10,3,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(3,'Đang của đó của đi','9781544028316',2019,7,7,2,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(4,'Hơn người không cái đó hơn','9781741748543',2007,7,7,10,6,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(5,'Nếu của sau mỗi','9781185304848',2006,10,10,2,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(6,'Sẽ hơn không trong đi','9781713936428',2018,2,1,9,1,'image/upload/https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(7,'Cũng mỗi của giống','9781002899809',1993,8,7,10,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(8,'Làm thay lớn trong mà','9780870961151',2012,5,5,2,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(9,'Của hơn với nơi hoặc','9780937454503',2007,7,5,9,4,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(10,'Chưa tại không của vẫn vì','9781591294948',2008,7,6,10,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(11,'Gần cái mỗi thì nhiều bạn','9781714637560',2008,10,10,10,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(12,'Cách cách cho vài tôi dưới','9780371491348',2000,9,9,9,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(13,'Đang không nếu tại và','9780014189052',2012,3,3,1,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(14,'Chỉ rất khi nào theo','9780445360068',2015,6,6,9,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(15,'Về như tại vì với trong','9781898316602',2009,9,9,6,11,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(16,'Cũng tôi chưa như chỉ','9780953057627',1993,3,3,4,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(17,'Có và cách vài để','9780802974914',2026,4,4,10,4,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(18,'Khi hoặc hơn từ khi lớn','9780927821001',2020,5,5,2,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(19,'Không của tự','9780240285832',2001,10,10,2,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(20,'Với có mỗi để của','9781670882097',2009,9,9,2,11,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(21,'Các để nơi giữa','9781961095762',2017,5,5,8,14,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(22,'Tại là cũng theo đang này','9780365291855',2004,10,9,9,13,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(23,'Chỉ nhưng với của','9781687666345',1998,7,5,10,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(24,'Tại của để của tại','9780430059403',2000,4,4,7,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(25,'Sau từ sau hơn bạn đến','9781013631498',2007,10,9,6,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(26,'Là để theo từng như','9781178173369',2024,6,6,4,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(27,'Chưa mỗi rất từng chưa lớn','9780522733495',2005,4,4,1,11,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(28,'Cho chỉ dưới này','9780476109421',2006,7,7,9,14,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(29,'Như giống số','9781985255012',2020,2,2,4,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(30,'Tại cái trong nào chưa sẽ là','9780729685825',2007,3,3,3,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(31,'Chỉ mà của','9781259215094',2009,10,10,8,6,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(32,'Dưới nào để cũng','9781227995430',2013,6,6,1,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(33,'Đi cho từng thì sẽ bên','9781663078872',2007,10,9,4,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(34,'Rất vài nơi giữa tại này','9780787770136',2016,9,9,3,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(35,'Đúng trong như từ như một','9780798435680',2009,9,8,8,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(36,'Tại cho với nhiều không','9780754773863',1994,4,3,4,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(37,'Gần có cho','9781911574347',2022,2,2,1,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(38,'Để để nào đó đã','9780229475209',2015,8,8,6,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(39,'Vài tại giữa cũng trong','9781260478303',2016,4,4,2,8,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(40,'Nhiều vì cũng của gần','9781515738862',2016,4,4,6,14,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(41,'Nơi cũng sẽ nhiều','9781698783406',2023,2,1,9,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(42,'Vài như giữa đang như','9781515381419',2012,7,7,6,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(43,'Hơn gần điều','9780601293292',2011,7,6,4,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(44,'Hơn các để','9781181503733',2026,6,6,8,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(45,'Làm cách làm','9781526214867',1999,9,9,10,13,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(46,'Của tại cho người','9780126739961',1995,3,2,6,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(47,'Với đúng cái dưới vì','9780141316161',2010,6,6,4,7,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(48,'Điều đi mà như như','9780234494929',1995,4,4,9,6,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(49,'Tự không mà nếu theo','9781045877758',2026,4,4,2,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(50,'Giữa tôi cái đúng để','9780719171406',2022,9,9,9,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(51,'Làm từng có','9781608943531',1990,9,8,9,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(52,'Bạn vậy nhiều điều tự','9781453771259',2016,9,9,1,15,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(53,'Vì và nhiều với như tại','9780903179225',2020,6,5,2,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(54,'Với của lớn','9781876762025',2013,4,4,5,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(55,'Vài từng đó','9781433522475',2009,2,2,7,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(56,'Vì một bạn của đã vài','9780647478493',2022,2,1,3,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(57,'Tại khi có rất khiến','9780981801711',1990,9,9,3,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(58,'Vẫn chưa nào','9781187653579',1999,8,5,7,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(59,'Để hơn nhiều để vẫn đang','9780312338435',2011,10,9,5,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(60,'Một cách chỉ được như có','9781768819400',2026,8,8,10,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(61,'Là đúng đến từng','9780649562824',1998,2,0,2,4,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(62,'Khiến trong cũng có','9780359791484',1994,4,4,8,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(63,'Như số của','9781211775253',2022,10,7,8,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(64,'Bạn giống mà một như cũng','9781586457730',2016,4,4,2,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(65,'Vẫn cho tại','9780229401444',2020,2,2,7,4,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(66,'Chưa được là này','9780182794690',1994,8,8,7,6,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(67,'Vẫn và để','9781632119018',1990,4,4,8,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(68,'Mà tại để để','9781594163081',2020,8,7,4,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(69,'Đúng đến là là','9780552550673',2022,9,6,8,8,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(70,'Cũng với cách vẫn','9781999594862',2016,9,9,6,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(71,'Vì thì có hơn nhiều','9780858990968',2021,8,7,7,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(72,'Gần khiến để vì','9781082676253',2026,6,6,2,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(73,'Hơn thay đã với hơn','9781790873067',2011,4,4,4,1,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(74,'Trong khi nếu thì','9780754924241',2001,7,7,1,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(75,'Là này hơn nơi đã','9780737553444',1992,9,9,7,15,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(76,'Cách nhưng để đang trong từ','9781255948736',2016,4,1,8,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(77,'Đang của tại như','9781557412522',1999,6,6,3,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(78,'Thay giống theo hơn sau người','9780288795478',2000,8,8,5,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(79,'Đúng cách được','9781616189648',2018,2,1,4,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(80,'Là lớn như cũng','9781051498091',1999,6,6,5,11,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(81,'Theo hơn cũng','9781519122636',2006,8,8,7,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(82,'Trong để tại','9781766024431',2026,6,6,3,4,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(83,'Có cũng người từ','9781624450044',2017,2,0,5,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(84,'Người chưa nơi tại đi vì','9780165964751',2026,6,6,2,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(85,'Nhiều tại thay rất','9780279344210',1993,9,9,4,12,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(86,'Hoặc tôi có mỗi hoặc đang','9780105806769',1990,7,7,4,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(87,'Giữa vẫn làm với vài cách','9780611296870',2009,10,10,10,13,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(88,'Có hơn rất tự của','9780880497886',2015,10,9,2,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(89,'Nếu làm mà','9781161148787',2020,8,7,9,8,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(90,'Dưới chưa điều nhưng','9780617200109',2008,2,2,3,15,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(91,'Các dưới một','9781901504088',2011,5,5,10,13,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(92,'Đó tại một','9780752917283',2000,3,1,1,11,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(93,'Này nào cho','9781892510297',1995,2,0,7,5,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp'),(94,'Có đi nào cho','9780956033789',2011,8,8,6,3,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg'),(95,'Sẽ không bạn hoặc gần','9781086567083',2011,6,6,6,2,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp'),(96,'Đến như nếu cái','9780013193364',2026,7,6,2,10,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg'),(97,'Thế với bên','9781206009929',2021,9,9,1,6,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg'),(98,'Nào bên đúng các thì','9780095280280',2024,10,10,9,9,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg'),(99,'Tự sau vẫn đến','9780091127121',2005,7,6,2,14,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg'),(100,'Cách điều thay','9781324847410',2023,7,7,9,13,'https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg');
/*!40000 ALTER TABLE `elibrary_book` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_borrowrecord`
--

DROP TABLE IF EXISTS `elibrary_borrowrecord`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_borrowrecord` (
  `record_id` int NOT NULL AUTO_INCREMENT,
  `borrow_date` datetime(6) NOT NULL,
  `due_date` datetime(6) NOT NULL,
  `return_date` datetime(6) DEFAULT NULL,
  `status` varchar(20) NOT NULL,
  `book_id` int NOT NULL,
  `librarian_id` int DEFAULT NULL,
  `reader_id` int NOT NULL,
  PRIMARY KEY (`record_id`),
  KEY `elibrary_borrowrecord_book_id_c81e28d0_fk_elibrary_book_book_id` (`book_id`),
  KEY `elibrary_borrowrecor_librarian_id_6a9a2932_fk_elibrary_` (`librarian_id`),
  KEY `elibrary_borrowrecor_reader_id_72539d6e_fk_elibrary_` (`reader_id`),
  CONSTRAINT `elibrary_borrowrecor_librarian_id_6a9a2932_fk_elibrary_` FOREIGN KEY (`librarian_id`) REFERENCES `elibrary_user` (`user_id`),
  CONSTRAINT `elibrary_borrowrecor_reader_id_72539d6e_fk_elibrary_` FOREIGN KEY (`reader_id`) REFERENCES `elibrary_user` (`user_id`),
  CONSTRAINT `elibrary_borrowrecord_book_id_c81e28d0_fk_elibrary_book_book_id` FOREIGN KEY (`book_id`) REFERENCES `elibrary_book` (`book_id`)
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_borrowrecord`
--

LOCK TABLES `elibrary_borrowrecord` WRITE;
/*!40000 ALTER TABLE `elibrary_borrowrecord` DISABLE KEYS */;
INSERT INTO `elibrary_borrowrecord` VALUES (1,'2026-03-03 17:30:14.815048','2026-03-17 17:30:14.815048',NULL,'OVERDUE',23,3,50),(2,'2026-03-14 17:30:14.815048','2026-03-28 17:30:14.815048',NULL,'OVERDUE',93,3,34),(3,'2026-03-14 17:30:14.815048','2026-03-28 17:30:14.815048','2026-03-25 17:30:14.815048','RETURNED',100,3,10),(4,'2026-03-02 17:30:14.815048','2026-03-16 17:30:14.815048','2026-03-05 17:30:14.815048','RETURNED',7,3,48),(5,'2026-03-18 17:30:14.815048','2026-04-01 17:30:14.815048','2026-03-23 17:30:14.815048','RETURNED',32,2,19),(6,'2026-03-08 17:30:14.815048','2026-03-22 17:30:14.815048',NULL,'BORROWED',61,2,14),(7,'2026-03-15 17:30:14.815048','2026-03-29 17:30:14.815048',NULL,'OVERDUE',88,3,50),(8,'2026-03-18 17:30:14.815048','2026-04-01 17:30:14.815048',NULL,'BORROWED',25,2,8),(9,'2026-03-04 17:30:14.815048','2026-03-18 17:30:14.815048',NULL,'BORROWED',58,2,18),(10,'2026-02-20 17:30:14.815048','2026-03-06 17:30:14.815048',NULL,'OVERDUE',93,2,41),(11,'2026-03-10 17:30:14.815048','2026-03-24 17:30:14.815048','2026-03-22 17:30:14.815048','RETURNED',13,2,13),(12,'2026-03-16 17:30:14.815048','2026-03-30 17:30:14.815048',NULL,'OVERDUE',58,3,26),(13,'2026-03-13 17:30:14.815048','2026-03-27 17:30:14.815048','2026-03-17 17:30:14.815048','RETURNED',51,2,18),(14,'2026-02-19 17:30:14.815048','2026-03-05 17:30:14.815048',NULL,'OVERDUE',89,2,43),(15,'2026-02-27 17:30:14.815048','2026-03-13 17:30:14.815048',NULL,'BORROWED',76,3,10),(16,'2026-03-16 17:30:14.815048','2026-03-30 17:30:14.815048',NULL,'OVERDUE',9,3,17),(17,'2026-03-18 17:30:14.815048','2026-04-01 17:30:14.815048',NULL,'OVERDUE',99,2,52),(18,'2026-02-27 17:30:14.815048','2026-03-13 17:30:14.815048',NULL,'BORROWED',10,2,29),(19,'2026-03-04 17:30:14.815048','2026-03-18 17:30:14.815048',NULL,'OVERDUE',79,3,23),(20,'2026-03-15 17:30:14.815048','2026-03-29 17:30:14.815048',NULL,'BORROWED',51,2,5),(21,'2026-03-08 17:30:14.815048','2026-03-22 17:30:14.815048','2026-03-11 17:30:14.815048','RETURNED',77,3,51),(22,'2026-02-22 17:30:14.815048','2026-03-08 17:30:14.815048',NULL,'BORROWED',41,2,34),(23,'2026-03-07 17:30:14.815048','2026-03-21 17:30:14.815048',NULL,'OVERDUE',92,3,37),(24,'2026-02-17 17:30:14.815048','2026-03-03 17:30:14.815048',NULL,'BORROWED',33,2,40),(25,'2026-03-03 17:30:14.815048','2026-03-17 17:30:14.815048',NULL,'BORROWED',76,3,47),(26,'2026-03-08 17:30:14.815048','2026-03-22 17:30:14.815048','2026-03-17 17:30:14.815048','RETURNED',67,2,35),(27,'2026-02-20 17:30:14.815048','2026-03-06 17:30:14.815048','2026-02-21 17:30:14.815048','RETURNED',31,2,42),(28,'2026-03-10 17:30:14.815048','2026-03-24 17:30:14.815048',NULL,'OVERDUE',69,3,22),(29,'2026-03-11 17:30:14.815048','2026-03-25 17:30:14.815048',NULL,'BORROWED',76,2,46),(30,'2026-02-26 17:30:14.815048','2026-03-12 17:30:14.815048',NULL,'OVERDUE',63,2,47),(31,'2026-03-15 17:30:14.815048','2026-03-29 17:30:14.815048',NULL,'OVERDUE',63,3,35),(32,'2026-03-09 17:30:14.815048','2026-03-23 17:30:14.815048',NULL,'OVERDUE',71,2,6),(33,'2026-03-07 17:30:14.815048','2026-03-21 17:30:14.815048','2026-03-15 17:30:14.815048','RETURNED',100,2,41),(34,'2026-03-02 17:30:14.815048','2026-03-16 17:30:14.815048','2026-03-13 17:30:14.815048','RETURNED',57,2,13),(35,'2026-03-09 17:30:14.815048','2026-03-23 17:30:14.815048',NULL,'BORROWED',35,2,41),(36,'2026-03-02 17:30:14.815048','2026-03-16 17:30:14.815048',NULL,'BORROWED',61,2,20),(37,'2026-03-10 17:30:14.815048','2026-03-24 17:30:14.815048',NULL,'BORROWED',36,2,48),(38,'2026-03-06 17:30:14.815048','2026-03-20 17:30:14.815048',NULL,'OVERDUE',46,2,46),(39,'2026-03-06 17:30:14.815048','2026-03-20 17:30:14.815048',NULL,'OVERDUE',53,3,33),(40,'2026-03-01 17:30:14.815048','2026-03-15 17:30:14.815048','2026-03-08 17:30:14.815048','RETURNED',17,2,31),(41,'2026-03-02 17:30:14.815048','2026-03-16 17:30:14.815048',NULL,'OVERDUE',9,2,32),(42,'2026-03-03 17:30:14.815048','2026-03-17 17:30:14.815048','2026-03-14 17:30:14.815048','RETURNED',14,2,40),(43,'2026-03-14 17:30:14.815048','2026-03-28 17:30:14.815048',NULL,'BORROWED',56,2,17),(44,'2026-02-22 17:30:14.815048','2026-03-08 17:30:14.815048',NULL,'OVERDUE',63,3,40),(45,'2026-03-02 17:30:14.815048','2026-03-16 17:30:14.815048',NULL,'OVERDUE',59,2,40),(46,'2026-02-17 17:30:14.815048','2026-03-03 17:30:14.815048',NULL,'OVERDUE',83,2,52),(47,'2026-03-05 17:30:14.815048','2026-03-19 17:30:14.815048',NULL,'BORROWED',22,2,4),(48,'2026-02-25 17:30:14.815048','2026-03-11 17:30:14.815048','2026-02-26 17:30:14.815048','RETURNED',72,3,25),(49,'2026-03-12 17:30:14.815048','2026-03-26 17:30:14.815048',NULL,'BORROWED',43,3,47),(50,'2026-02-18 17:30:14.815048','2026-03-04 17:30:14.815048','2026-03-03 17:30:14.815048','RETURNED',62,2,34),(51,'2026-02-27 17:30:14.815048','2026-03-13 17:30:14.815048',NULL,'BORROWED',69,2,21),(52,'2026-03-11 17:30:14.815048','2026-03-25 17:30:14.815048',NULL,'OVERDUE',7,2,21),(53,'2026-02-27 17:30:14.815048','2026-03-13 17:30:14.815048',NULL,'BORROWED',69,3,36),(54,'2026-03-06 17:30:14.815048','2026-03-20 17:30:14.815048',NULL,'OVERDUE',92,3,4),(55,'2026-02-22 17:30:14.815048','2026-03-08 17:30:14.815048','2026-02-26 17:30:14.815048','RETURNED',65,3,5),(56,'2026-02-20 17:30:14.815048','2026-03-06 17:30:14.815048',NULL,'BORROWED',58,2,51),(57,'2026-03-07 17:30:14.815048','2026-03-21 17:30:14.815048',NULL,'OVERDUE',23,3,33),(58,'2026-02-28 17:30:14.815048','2026-03-14 17:30:14.815048',NULL,'BORROWED',68,3,27),(59,'2026-03-16 17:30:14.815048','2026-03-30 17:30:14.815048',NULL,'BORROWED',96,3,35),(60,'2026-03-10 17:30:14.815048','2026-03-24 17:30:14.815048',NULL,'BORROWED',83,2,10);
/*!40000 ALTER TABLE `elibrary_borrowrecord` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_borrowrule`
--

DROP TABLE IF EXISTS `elibrary_borrowrule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_borrowrule` (
  `rule_id` int NOT NULL AUTO_INCREMENT,
  `max_borrow_days` int NOT NULL,
  `fine_per_day` decimal(10,2) NOT NULL,
  `max_renew_times` int NOT NULL,
  `max_renew_days` int NOT NULL,
  PRIMARY KEY (`rule_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_borrowrule`
--

LOCK TABLES `elibrary_borrowrule` WRITE;
/*!40000 ALTER TABLE `elibrary_borrowrule` DISABLE KEYS */;
INSERT INTO `elibrary_borrowrule` VALUES (1,15,5000.00,3,7);
/*!40000 ALTER TABLE `elibrary_borrowrule` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_category`
--

DROP TABLE IF EXISTS `elibrary_category`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_category` (
  `category_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` longtext,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_category`
--

LOCK TABLES `elibrary_category` WRITE;
/*!40000 ALTER TABLE `elibrary_category` DISABLE KEYS */;
INSERT INTO `elibrary_category` VALUES (1,'Công nghệ thông tin','Này giống chỉ hoặc như vậy. Đang gần cũng gần.'),(2,'Văn học Tiếng Việt','Thay trong thì cho bạn số. Như người với trong nhiều trong theo.\nThì một tại thì.'),(3,'Văn học Nước Ngoài','Từng từ từ hơn đang của. Cái được đang. Cho từng thì đó mà.'),(4,'Kinh tế - Khởi nghiệp','Khiến cho số tại vài từng. Hơn về đúng này.\nGiữa tại của sau này.\nGiữa các đi.'),(5,'Tâm lý học','Làm lớn chỉ mà nào trong đang.\nNếu nào trong nào. Có số để cách của. Với sẽ số của như giống.'),(6,'Khoa học Viễn tưởng','Được cho giống gần với. Cách rất đi. Không tại hoặc có này đúng từng giống. Cái gần số rất tại thế.'),(7,'Lịch sử','Và về tự thay khiến. Rất bên cũng vài đúng nếu. Bạn thế khiến không này đi.'),(8,'Kỹ năng sống','Tại đến theo thay thì vậy được. Và với nếu tại để. Vài điều nhưng một nào bên.'),(9,'Y học - Sức khỏe','Đó với của giống. Thế bạn từng vài cái cho. Từng về vẫn như như để.'),(10,'Ngoại ngữ','Giống cái của đó vài hoặc mà.\nĐược nhưng khi về tại. Vậy cái khi đúng cách đúng.');
/*!40000 ALTER TABLE `elibrary_category` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_finereceipt`
--

DROP TABLE IF EXISTS `elibrary_finereceipt`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_finereceipt` (
  `fine_id` int NOT NULL AUTO_INCREMENT,
  `amount` decimal(10,2) NOT NULL,
  `reason` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) NOT NULL,
  `status` varchar(20) NOT NULL,
  `record_id` int NOT NULL,
  PRIMARY KEY (`fine_id`),
  UNIQUE KEY `record_id` (`record_id`),
  CONSTRAINT `elibrary_finereceipt_record_id_686ec54f_fk_elibrary_` FOREIGN KEY (`record_id`) REFERENCES `elibrary_borrowrecord` (`record_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_finereceipt`
--

LOCK TABLES `elibrary_finereceipt` WRITE;
/*!40000 ALTER TABLE `elibrary_finereceipt` DISABLE KEYS */;
INSERT INTO `elibrary_finereceipt` VALUES (1,10000.00,'Trễ hạn 2 ngày','2026-03-19 17:30:14.815048','PAID',1),(2,65000.00,'Trễ hạn 13 ngày','2026-03-19 17:30:14.846909','PAID',10),(3,70000.00,'Trễ hạn 14 ngày','2026-03-19 17:30:14.846909','PAID',14),(4,5000.00,'Trễ hạn 1 ngày','2026-03-19 17:30:14.862931','PAID',19),(5,35000.00,'Trễ hạn 7 ngày','2026-03-19 17:30:14.878638','UNPAID',30),(6,15000.00,'Trễ hạn 3 ngày','2026-03-19 17:30:14.894308','UNPAID',41),(7,55000.00,'Trễ hạn 11 ngày','2026-03-19 17:30:14.894308','UNPAID',44),(8,15000.00,'Trễ hạn 3 ngày','2026-03-19 17:30:14.894308','UNPAID',45),(9,80000.00,'Trễ hạn 16 ngày','2026-03-19 17:30:14.894308','UNPAID',46);
/*!40000 ALTER TABLE `elibrary_finereceipt` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_publisher`
--

DROP TABLE IF EXISTS `elibrary_publisher`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_publisher` (
  `publisher_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `phone` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`publisher_id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_publisher`
--

LOCK TABLES `elibrary_publisher` WRITE;
/*!40000 ALTER TABLE `elibrary_publisher` DISABLE KEYS */;
INSERT INTO `elibrary_publisher` VALUES (1,'Nguyễn Dương Công ty Hợp danh','90 Hoàng Ngõ\nJaneThành phố, 261074','02 7596967'),(2,'Bùi và Trần Tập Đoàn','786 Jane Tổ\nThành phố JohnHuyện, 192864','(07)226-6638'),(3,'Mai và Hoàng Công ty Hợp danh','21 Jane Khu\nJaneThị xã, 231809','01 4722274'),(4,'Phạm và đối tác Công ty TNHH','9 Bùi Làng\nJohnHuyện, 337165','+84 93 5402444'),(5,'Dương Doanh nghiệp tư nhân','8 Trần Dãy\nJaneThành phố, 336595','(03) 2536 5395'),(6,'Nguyễn và đối tác Công ty TNHH','Quận JaneQuận\n523 Jane Số, 559843','01 0336160'),(7,'Đặng và đối tác Doanh nghiệp tư nhân','5 Jane Tổ\nThành phố JohnThị xã, 375625','03 6816 0440'),(8,'Lê và đối tác Công ty TNHH MTV','485 Đặng Đường\nHuyện JohnQuận, 810151','+84-65-928448'),(9,'Trần và đối tác Doanh nghiệp tư nhân','4 John Hẻm\nHuyện JaneThị xã, 403669','(06) 4676 0164'),(10,'Trần Nguyễn Công ty Trách nhiệm hữu hạn','440 Mai Dãy\nHuyện JaneQuận, 941775','+84-15-230147'),(11,'Trần và đối tác Công ty Cổ phần','9 Bùi Làng\nQuận JaneQuận, 148385','05 2870 7529'),(12,'Phạm Lê Công ty Trách nhiệm hữu hạn','054 Jane Hẻm\nJohnXã, 718288','09 0909992'),(13,'Mai Công ty Cổ phần','29 Phạm Đường\nQuận JaneXã, 695879','(04) 8168 5207'),(14,'Bùi và đối tác Tập Đoàn','574 Jane Tổ\nJohnHuyện, 201149','03 3073 0490'),(15,'Mai Phạm Tập Đoàn','543 Jane Tổ\nHuyện JaneThị xã, 649091','(06)188-8135');
/*!40000 ALTER TABLE `elibrary_publisher` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_reservation`
--

DROP TABLE IF EXISTS `elibrary_reservation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_reservation` (
  `reservation_id` int NOT NULL AUTO_INCREMENT,
  `reserve_date` datetime(6) NOT NULL,
  `status` varchar(20) NOT NULL,
  `book_id` int NOT NULL,
  `reader_id` int NOT NULL,
  PRIMARY KEY (`reservation_id`),
  KEY `elibrary_reservation_book_id_ce4fcee5_fk_elibrary_book_book_id` (`book_id`),
  KEY `elibrary_reservation_reader_id_97838ee6_fk_elibrary_user_user_id` (`reader_id`),
  CONSTRAINT `elibrary_reservation_book_id_ce4fcee5_fk_elibrary_book_book_id` FOREIGN KEY (`book_id`) REFERENCES `elibrary_book` (`book_id`),
  CONSTRAINT `elibrary_reservation_reader_id_97838ee6_fk_elibrary_user_user_id` FOREIGN KEY (`reader_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_reservation`
--

LOCK TABLES `elibrary_reservation` WRITE;
/*!40000 ALTER TABLE `elibrary_reservation` DISABLE KEYS */;
/*!40000 ALTER TABLE `elibrary_reservation` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_user`
--

DROP TABLE IF EXISTS `elibrary_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_user` (
  `password` varchar(128) NOT NULL,
  `last_login` datetime(6) DEFAULT NULL,
  `is_superuser` tinyint(1) NOT NULL,
  `username` varchar(150) NOT NULL,
  `first_name` varchar(150) NOT NULL,
  `last_name` varchar(150) NOT NULL,
  `is_staff` tinyint(1) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `date_joined` datetime(6) NOT NULL,
  `user_id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `role` varchar(20) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `avatar` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=56 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_user`
--

LOCK TABLES `elibrary_user` WRITE;
/*!40000 ALTER TABLE `elibrary_user` DISABLE KEYS */;
INSERT INTO `elibrary_user` VALUES ('pbkdf2_sha256$1000000$XySOTG9w3sWTYBGeVMzGWV$mDFJiAHYtsRI8WKZLs8C+RrnO5yG1TdG9gK58dZZrBk=','2026-04-12 06:28:40.117442',1,'admin','','',1,1,'2026-03-19 17:15:41.019694',1,'admin123@gmail.com','',NULL,'ADMIN',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'thuthu01','','',1,1,'2026-03-19 17:30:14.294117',2,'lib1@lib.com','Thủ thư Trưởng',NULL,'LIBRARIAN',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'thuthu02','','',1,1,'2026-03-19 17:30:14.294117',3,'lib2@lib.com','Thủ thư Phụ',NULL,'LIBRARIAN',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_1','','',0,1,'2026-03-19 17:30:14.294117',4,'tranjane@example.net','Lê Minh Khôi','5253365','READER','','https://res.cloudinary.com/drtp2ufx2/image/upload/v1775988413/avatars/user_4.jpg'),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_2','','',0,1,'2026-03-19 17:30:14.294117',5,'buijohn@example.org','Nhật Vũ','08 9712423','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_3','','',0,1,'2026-03-19 17:30:14.294117',6,'hoangjohn@example.org','Cô Hạnh Đặng','8449446928','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_4','','',0,1,'2026-03-19 17:30:14.309824',7,'john29@example.net','Chị Bảo Bùi','044-8969','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_5','','',0,1,'2026-03-19 17:30:14.309824',8,'jane97@example.net','Chị Nhật Lê','84265509866','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_6','','',0,1,'2026-03-19 17:30:14.309824',9,'nguyenjohn@example.org','Chị Ánh Đặng','03 8383 1098','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_7','','',0,1,'2026-03-19 17:30:14.309824',10,'john89@example.net','Hải Trần','84 56 6265321','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_8','','',0,1,'2026-03-19 17:30:14.309824',11,'janebui@example.net','Khoa Vũ','8462564070','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_9','','',0,1,'2026-03-19 17:30:14.309824',12,'jane19@example.net','Chị Nhật Hoàng','07 0223 2508','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_10','','',0,1,'2026-03-19 17:30:14.309824',13,'johnvu@example.com','Hạnh Hoàng Phạm','04 6210385','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_11','','',0,1,'2026-03-19 17:30:14.309824',14,'ovu@example.net','Phúc Vũ','01 0450 3987','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_12','','',0,1,'2026-03-19 17:30:14.309824',15,'dpham@example.net','Hải Phạm','+84-01-144207','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_13','','',0,1,'2026-03-19 17:30:14.309824',16,'janeduong@example.com','Hồng Mai','03 1132975','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_14','','',0,1,'2026-03-19 17:30:14.309824',17,'jane06@example.net','Lê Khôi','0853176865','READER','quốc lộ 30, ấp 4',''),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_15','','',0,1,'2026-03-19 17:30:14.325604',18,'janele@example.com','Nhật Trần','84753459477','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_16','','',0,1,'2026-03-19 17:30:14.325604',19,'johnduong@example.net','Nhật Quang Phạm','8465221780','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_17','','',0,1,'2026-03-19 17:30:14.325604',20,'john28@example.com','Dũng Đức Vũ','84868969429','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_18','','',0,1,'2026-03-19 17:30:14.325604',21,'maijane@example.net','Phương Bảo Đặng','072864 1911','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_19','','',0,1,'2026-03-19 17:30:14.325604',22,'tvu@example.net','Quý cô Lan Lê','05 1440877','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_20','','',0,1,'2026-03-19 17:30:14.325604',23,'janemai@example.org','Dương Đặng','+84-62-388 0951','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_21','','',0,1,'2026-03-19 17:30:14.325604',24,'jane98@example.net','Chi Trần','+84-67-777 5855','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_22','','',0,1,'2026-03-19 17:30:14.325604',25,'ypham@example.org','Ánh Trần','06 0526512','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_23','','',0,1,'2026-03-19 17:30:14.325604',26,'jane76@example.net','Hạnh Phú Đặng','+84 38 5900759','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_24','','',0,1,'2026-03-19 17:30:14.339784',27,'jane63@example.net','Ông Bảo Trần','07 5531551','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_25','','',0,1,'2026-03-19 17:30:14.341637',28,'anguyen@example.org','Hải Mai Vũ','(08)055-6624','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_26','','',0,1,'2026-03-19 17:30:14.341637',29,'john05@example.com','Bảo Phạm','04 4388639','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_27','','',0,1,'2026-03-19 17:30:14.341637',30,'hoangjane@example.net','Cô Duyên Trần','(01) 7849 0959','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_28','','',0,1,'2026-03-19 17:30:14.341637',31,'johnle@example.net','Phương Trần','+84 29 8080579','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_29','','',0,1,'2026-03-19 17:30:14.341637',32,'johnpham@example.com','Bác Trung Trần','+84 43 8155511','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_30','','',0,1,'2026-03-19 17:30:14.341637',33,'phamjohn@example.net','Quý ông Phúc Đặng','00 5665976','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_31','','',0,1,'2026-03-19 17:30:14.341637',34,'ktran@example.net','Trung Phú Đặng','(00) 4031 2712','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_32','','',0,1,'2026-03-19 17:30:14.341637',35,'jane09@example.org','Chị Ngọc Phạm','03 6074640','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_33','','',0,1,'2026-03-19 17:30:14.341637',36,'buijohn@example.net','Bà Lan Phạm','(06) 0501 1379','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_34','','',0,1,'2026-03-19 17:30:14.341637',37,'john41@example.net','Ông Anh Nguyễn','03 3863 1426','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_35','','',0,1,'2026-03-19 17:30:14.341637',38,'nguyenjane@example.net','Tú Dương','01 5489573','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_36','','',0,1,'2026-03-19 17:30:14.357405',39,'janepham@example.org','Minh Hữu Lê','(03) 5815 0319','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_37','','',0,1,'2026-03-19 17:30:14.357405',40,'jane36@example.com','Phúc Mai Bảo Đặng','+84-42-794 3265','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_38','','',0,1,'2026-03-19 17:30:14.357405',41,'john68@example.org','Thành Vũ','00 5280 0858','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_39','','',0,1,'2026-03-19 17:30:14.357405',42,'lejane@example.com','Nhật Vũ','05 6968 6881','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_40','','',0,1,'2026-03-19 17:30:14.357405',43,'abui@example.com','Bà Vân Lê','+84 06 2294335','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_41','','',0,1,'2026-03-19 17:30:14.357405',44,'johnbui@example.net','Ông Dũng Mai','+84 84 1254365','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_42','','',0,1,'2026-03-19 17:30:14.357405',45,'lejohn@example.com','Tú Thế Bùi','+84 10 6710028','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_43','','',0,1,'2026-03-19 17:30:14.357405',46,'john06@example.org','Quang Trần','01 0534 5731','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_44','','',0,1,'2026-03-19 17:30:14.357405',47,'duongjohn@example.com','Minh Tấn Nguyễn','05 4880176','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_45','','',0,1,'2026-03-19 17:30:14.357405',48,'mvu@example.com','Quý ông Nhiên Phạm','01 3393 1552','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_46','','',0,1,'2026-03-19 17:30:14.373234',49,'janevu@example.com','Bảo Thế Hoàng','+84 67 3561858','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_47','','',0,1,'2026-03-19 17:30:14.373234',50,'phamjane@example.com','Phương Trần','+84-22-311343','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_48','','',0,1,'2026-03-19 17:30:14.373234',51,'janehoang@example.net','Khoa Mai Nguyễn','(04) 4201 0913','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_49','','',0,1,'2026-03-19 17:30:14.373234',52,'tranjohn@example.org','Cô Chi Bùi','(06) 0369 0119','READER',NULL,NULL),('pbkdf2_sha256$1000000$lQIULmD5GZpvqnXr9FPNg8$UqrmiIbrWN3Rwm9CYj0UXHFbAjfmMB3hCGYo8ri0ziw=',NULL,0,'docgia_50','','',0,1,'2026-03-19 17:30:14.373234',53,'janenguyen@example.net','Bà Hồng Trần','(04)057-9490','READER',NULL,NULL),('pbkdf2_sha256$1000000$PRjOcflZJm0Ec1IgOWOC6n$oFBAJKt4a+3aTz58+7bXLx2MQFpWKQd1dD2VK9mHkpQ=',NULL,0,'khoilm','','',0,1,'2026-03-29 18:16:35.501660',54,'2351050084khoi@ou.edu.vn','',NULL,'READER',NULL,NULL),('pbkdf2_sha256$1000000$xWFUcDZHKzn0xWTqdHFpyx$926AlC9ZXw1dtZSOapYcus+q6ndf5NiEWOKdpfYS7Xk=',NULL,0,'tn1','','',0,1,'2026-04-13 06:19:20.810184',55,'minkhoi.dev@gmail.com','Lê Minh Khôi','5253365','READER','quốc lộ 30, ấp 4','https://res.cloudinary.com/drtp2ufx2/image/upload/v1776061330/avatars/user_55.jpg');
/*!40000 ALTER TABLE `elibrary_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_user_groups`
--

DROP TABLE IF EXISTS `elibrary_user_groups`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_user_groups` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `group_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `elibrary_user_groups_user_id_group_id_f528ff43_uniq` (`user_id`,`group_id`),
  KEY `elibrary_user_groups_group_id_95b64648_fk_auth_group_id` (`group_id`),
  CONSTRAINT `elibrary_user_groups_group_id_95b64648_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`),
  CONSTRAINT `elibrary_user_groups_user_id_15ebe038_fk_elibrary_user_user_id` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_user_groups`
--

LOCK TABLES `elibrary_user_groups` WRITE;
/*!40000 ALTER TABLE `elibrary_user_groups` DISABLE KEYS */;
/*!40000 ALTER TABLE `elibrary_user_groups` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `elibrary_user_user_permissions`
--

DROP TABLE IF EXISTS `elibrary_user_user_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `elibrary_user_user_permissions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `elibrary_user_user_permi_user_id_permission_id_cbc8c8e5_uniq` (`user_id`,`permission_id`),
  KEY `elibrary_user_user_p_permission_id_ba039a5a_fk_auth_perm` (`permission_id`),
  CONSTRAINT `elibrary_user_user_p_permission_id_ba039a5a_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `elibrary_user_user_p_user_id_5d7e5bf7_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `elibrary_user_user_permissions`
--

LOCK TABLES `elibrary_user_user_permissions` WRITE;
/*!40000 ALTER TABLE `elibrary_user_user_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `elibrary_user_user_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_accesstoken`
--

DROP TABLE IF EXISTS `oauth2_provider_accesstoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_accesstoken` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `token` longtext NOT NULL,
  `expires` datetime(6) NOT NULL,
  `scope` longtext NOT NULL,
  `application_id` bigint DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `created` datetime(6) NOT NULL,
  `updated` datetime(6) NOT NULL,
  `source_refresh_token_id` bigint DEFAULT NULL,
  `id_token_id` bigint DEFAULT NULL,
  `token_checksum` varchar(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `oauth2_provider_accesstoken_token_checksum_85319a26_uniq` (`token_checksum`),
  UNIQUE KEY `source_refresh_token_id` (`source_refresh_token_id`),
  UNIQUE KEY `id_token_id` (`id_token_id`),
  KEY `oauth2_provider_acce_application_id_b22886e1_fk_oauth2_pr` (`application_id`),
  KEY `oauth2_provider_acce_user_id_6e4c9a65_fk_elibrary_` (`user_id`),
  CONSTRAINT `oauth2_provider_acce_application_id_b22886e1_fk_oauth2_pr` FOREIGN KEY (`application_id`) REFERENCES `oauth2_provider_application` (`id`),
  CONSTRAINT `oauth2_provider_acce_id_token_id_85db651b_fk_oauth2_pr` FOREIGN KEY (`id_token_id`) REFERENCES `oauth2_provider_idtoken` (`id`),
  CONSTRAINT `oauth2_provider_acce_source_refresh_token_e66fbc72_fk_oauth2_pr` FOREIGN KEY (`source_refresh_token_id`) REFERENCES `oauth2_provider_refreshtoken` (`id`),
  CONSTRAINT `oauth2_provider_acce_user_id_6e4c9a65_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_accesstoken`
--

LOCK TABLES `oauth2_provider_accesstoken` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_accesstoken` DISABLE KEYS */;
INSERT INTO `oauth2_provider_accesstoken` VALUES (1,'FVKCEsgPOPTrqkA0sb5UHkM0gfH37q','2026-04-12 17:35:56.827028','read write',1,4,'2026-04-12 07:35:56.827028','2026-04-12 07:35:56.827028',NULL,NULL,'2f516922e2d32a58af37dda30b4cd5787c954866994819971f365004bf3733f7'),(2,'Em1zr2Xc4hXG1ZzgY1Cixup8zT3YEI','2026-04-12 19:40:11.017404','read write',1,4,'2026-04-12 09:40:11.017404','2026-04-12 09:40:11.017404',NULL,NULL,'e74a9fc9944c46464245657712ea4fdf8c96a42aecf528a5d3035dfc5b215d2c'),(3,'FPrbaztt3ynYZN4y4USbJ9bHQj3kKT','2026-04-13 03:34:03.927717','read write',1,4,'2026-04-12 17:34:03.928727','2026-04-12 17:34:03.928727',NULL,NULL,'f441f8df42fa52f25929a153c4603b5481cd72c33c680fcaaff6ce6d07b8e957'),(4,'6rOFhRj7ZYeYPQylaoskhoC4HCewPM','2026-04-13 03:43:15.207221','read write',1,4,'2026-04-12 17:43:15.207221','2026-04-12 17:43:15.207221',NULL,NULL,'5ab61b8ea6645bd9b3f0d74f2580e01b55728c7e06eefee13e942c7f8a243fdf'),(5,'8HuaFpnEAlyEQlC7Q7F5qvdZDvDgap','2026-04-13 04:00:54.131451','read write',1,2,'2026-04-12 18:00:54.131451','2026-04-12 18:00:54.131451',NULL,NULL,'a36395c968ff50cbbf6682ebe698875ad7f7215ee64e193f9b183f0f4af06feb'),(6,'Ci8O7WpKRsvQ5TypjtgHH8fnwYFDyF','2026-04-13 15:56:18.246939','read write',1,4,'2026-04-13 05:56:18.246939','2026-04-13 05:56:18.246939',NULL,NULL,'cac57f123cdb6fe9d1a80a562f6d8c20a722e5a50697efcd9a3a8be11e739e29'),(7,'MUoZe2Hc5joJ5uzsVaJjSWArV6PQbd','2026-04-13 16:19:39.464569','read write',1,55,'2026-04-13 06:19:39.464569','2026-04-13 06:19:39.464569',NULL,NULL,'fabcfabc48cf56d8ac787417d03e856bd97c65099574da39b3971e8db8848041'),(8,'dHbsIwSVa2DlFQviYLmdSE0R4SKOoG','2026-04-13 16:20:47.529188','read write',1,55,'2026-04-13 06:20:47.529188','2026-04-13 06:20:47.529188',NULL,NULL,'965f8a9cdb45e4fdcbc657036a928ff675b9386bd761b072231f546d777b6b98');
/*!40000 ALTER TABLE `oauth2_provider_accesstoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_application`
--

DROP TABLE IF EXISTS `oauth2_provider_application`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_application` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `client_id` varchar(100) NOT NULL,
  `redirect_uris` longtext NOT NULL,
  `client_type` varchar(32) NOT NULL,
  `authorization_grant_type` varchar(44) NOT NULL,
  `client_secret` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `user_id` int DEFAULT NULL,
  `skip_authorization` tinyint(1) NOT NULL,
  `created` datetime(6) NOT NULL,
  `updated` datetime(6) NOT NULL,
  `algorithm` varchar(5) NOT NULL,
  `post_logout_redirect_uris` longtext NOT NULL,
  `hash_client_secret` tinyint(1) NOT NULL,
  `allowed_origins` longtext NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `client_id` (`client_id`),
  KEY `oauth2_provider_appl_user_id_79829054_fk_elibrary_` (`user_id`),
  KEY `oauth2_provider_application_client_secret_53133678` (`client_secret`),
  CONSTRAINT `oauth2_provider_appl_user_id_79829054_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_application`
--

LOCK TABLES `oauth2_provider_application` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_application` DISABLE KEYS */;
INSERT INTO `oauth2_provider_application` VALUES (1,'tjNGztWsDC24CnZb3RyjlE3YZ5lxkCFZPNdMcmz6','','confidential','password','pbkdf2_sha256$1000000$4KgUmrrVc5jWfEdVrtRgfO$LpQjSZIgrKlB+VDcRImBMdobb0E3mh8NJ0wPRjkoKM4=','MyApp',1,0,'2026-04-12 06:31:07.150654','2026-04-12 06:31:07.150654','','',1,'');
/*!40000 ALTER TABLE `oauth2_provider_application` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_devicegrant`
--

DROP TABLE IF EXISTS `oauth2_provider_devicegrant`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_devicegrant` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `device_code` varchar(100) NOT NULL,
  `user_code` varchar(100) NOT NULL,
  `scope` varchar(64) DEFAULT NULL,
  `interval` int NOT NULL,
  `expires` datetime(6) NOT NULL,
  `status` varchar(64) NOT NULL,
  `client_id` varchar(100) NOT NULL,
  `last_checked` datetime(6) NOT NULL,
  `user_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `device_code` (`device_code`),
  UNIQUE KEY `oauth2_provider_devicegrant_unique_device_code` (`device_code`),
  KEY `oauth2_provider_devi_user_id_1cec5156_fk_elibrary_` (`user_id`),
  KEY `oauth2_provider_devicegrant_client_id_229dd06d` (`client_id`),
  CONSTRAINT `oauth2_provider_devi_user_id_1cec5156_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_devicegrant`
--

LOCK TABLES `oauth2_provider_devicegrant` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_devicegrant` DISABLE KEYS */;
/*!40000 ALTER TABLE `oauth2_provider_devicegrant` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_grant`
--

DROP TABLE IF EXISTS `oauth2_provider_grant`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_grant` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `code` varchar(255) NOT NULL,
  `expires` datetime(6) NOT NULL,
  `redirect_uri` longtext NOT NULL,
  `scope` longtext NOT NULL,
  `application_id` bigint NOT NULL,
  `user_id` int NOT NULL,
  `created` datetime(6) NOT NULL,
  `updated` datetime(6) NOT NULL,
  `code_challenge` varchar(128) NOT NULL,
  `code_challenge_method` varchar(10) NOT NULL,
  `nonce` varchar(255) NOT NULL,
  `claims` longtext NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  KEY `oauth2_provider_gran_application_id_81923564_fk_oauth2_pr` (`application_id`),
  KEY `oauth2_provider_grant_user_id_e8f62af8_fk_elibrary_user_user_id` (`user_id`),
  CONSTRAINT `oauth2_provider_gran_application_id_81923564_fk_oauth2_pr` FOREIGN KEY (`application_id`) REFERENCES `oauth2_provider_application` (`id`),
  CONSTRAINT `oauth2_provider_grant_user_id_e8f62af8_fk_elibrary_user_user_id` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_grant`
--

LOCK TABLES `oauth2_provider_grant` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_grant` DISABLE KEYS */;
/*!40000 ALTER TABLE `oauth2_provider_grant` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_idtoken`
--

DROP TABLE IF EXISTS `oauth2_provider_idtoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_idtoken` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `jti` char(32) NOT NULL,
  `expires` datetime(6) NOT NULL,
  `scope` longtext NOT NULL,
  `created` datetime(6) NOT NULL,
  `updated` datetime(6) NOT NULL,
  `application_id` bigint DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `jti` (`jti`),
  KEY `oauth2_provider_idto_application_id_08c5ff4f_fk_oauth2_pr` (`application_id`),
  KEY `oauth2_provider_idto_user_id_dd512b59_fk_elibrary_` (`user_id`),
  CONSTRAINT `oauth2_provider_idto_application_id_08c5ff4f_fk_oauth2_pr` FOREIGN KEY (`application_id`) REFERENCES `oauth2_provider_application` (`id`),
  CONSTRAINT `oauth2_provider_idto_user_id_dd512b59_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_idtoken`
--

LOCK TABLES `oauth2_provider_idtoken` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_idtoken` DISABLE KEYS */;
/*!40000 ALTER TABLE `oauth2_provider_idtoken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `oauth2_provider_refreshtoken`
--

DROP TABLE IF EXISTS `oauth2_provider_refreshtoken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `oauth2_provider_refreshtoken` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `token` varchar(255) NOT NULL,
  `access_token_id` bigint DEFAULT NULL,
  `application_id` bigint NOT NULL,
  `user_id` int NOT NULL,
  `created` datetime(6) NOT NULL,
  `updated` datetime(6) NOT NULL,
  `revoked` datetime(6) DEFAULT NULL,
  `token_family` char(32) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `access_token_id` (`access_token_id`),
  UNIQUE KEY `oauth2_provider_refreshtoken_token_revoked_af8a5134_uniq` (`token`,`revoked`),
  KEY `oauth2_provider_refr_application_id_2d1c311b_fk_oauth2_pr` (`application_id`),
  KEY `oauth2_provider_refr_user_id_da837fce_fk_elibrary_` (`user_id`),
  CONSTRAINT `oauth2_provider_refr_access_token_id_775e84e8_fk_oauth2_pr` FOREIGN KEY (`access_token_id`) REFERENCES `oauth2_provider_accesstoken` (`id`),
  CONSTRAINT `oauth2_provider_refr_application_id_2d1c311b_fk_oauth2_pr` FOREIGN KEY (`application_id`) REFERENCES `oauth2_provider_application` (`id`),
  CONSTRAINT `oauth2_provider_refr_user_id_da837fce_fk_elibrary_` FOREIGN KEY (`user_id`) REFERENCES `elibrary_user` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `oauth2_provider_refreshtoken`
--

LOCK TABLES `oauth2_provider_refreshtoken` WRITE;
/*!40000 ALTER TABLE `oauth2_provider_refreshtoken` DISABLE KEYS */;
INSERT INTO `oauth2_provider_refreshtoken` VALUES (1,'sLLQ9IulIchdzasjyKAdqwWVQ08YQP',1,1,4,'2026-04-12 07:35:56.842989','2026-04-12 07:35:56.842989',NULL,'61e58bc44a9c4249bb9fe5ae3cd7eb78'),(2,'IAGMe85kP8ddQBX5FSVY0e8KssixRI',2,1,4,'2026-04-12 09:40:11.019301','2026-04-12 09:40:11.019301',NULL,'63ec591b6efc465ba0ab685dd71b941d'),(3,'vw57K0Icy8gawno75vhfV9ZK8kVleF',3,1,4,'2026-04-12 17:34:03.929358','2026-04-12 17:34:03.929358',NULL,'f78147e874374924a8e1247007050ee6'),(4,'4GltK9qCHfea24rfFkyc99z3VVACVo',4,1,4,'2026-04-12 17:43:15.207221','2026-04-12 17:43:15.207221',NULL,'7a12d83e1d304de18843d04d4d06638b'),(5,'oNEQDxBmER6m3Puz9zqPjLHVQfOXRK',5,1,2,'2026-04-12 18:00:54.131451','2026-04-12 18:00:54.131451',NULL,'338e9ee36dde406b82014072137b6682'),(6,'ut8dfy9UXr232TRMKCTU0CLcEC6UVL',6,1,4,'2026-04-13 05:56:18.246939','2026-04-13 05:56:18.246939',NULL,'ee999995223f4abcbdbaf1f8c296e493'),(7,'jEoS7upjy2OZ9xwL6uBZpMLfsmAqn3',7,1,55,'2026-04-13 06:19:39.464569','2026-04-13 06:19:39.464569',NULL,'044a74cea0bb4082a1f3e73775d7ee36'),(8,'1faiN39WD1EkoyW2X9gunHwL0lFQsX',8,1,55,'2026-04-13 06:20:47.529188','2026-04-13 06:20:47.529188',NULL,'8ce0e6e6898a4c9aab8fdeeca3155b21');
/*!40000 ALTER TABLE `oauth2_provider_refreshtoken` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-13 21:25:20
