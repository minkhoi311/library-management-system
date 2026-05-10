import os
import django
from django.utils import timezone

# 1. Trỏ đường dẫn đến file settings.py của dự án
# Lưu ý: Thay 'tên_project.settings' bằng tên thư mục chứa file settings.py của bạn.
# Ví dụ: Nếu thư mục chứa settings.py tên là 'core' hoặc 'backend', hãy sửa thành 'core.settings' hoặc 'backend.settings'
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'elibraryapi.settings')

# 2. Khởi tạo môi trường Django
django.setup()


import datetime
from elibrary.models import User, Category, Author, Publisher, Book, BorrowRecord, FineReceipt, BorrowRule

# ========== CATEGORIES ==========
categories = [
    (1, 'Công nghệ thông tin', 'Này giống chỉ hoặc như vậy. Đang gần cũng gần.'),
    (2, 'Văn học Tiếng Việt', 'Thay trong thì cho bạn số. Như người với trong nhiều trong theo. Thì một tại thì.'),
    (3, 'Văn học Nước Ngoài', 'Từng từ từ hơn đang của. Cái được đang. Cho từng thì đó mà.'),
    (4, 'Kinh tế - Khởi nghiệp', 'Khiến cho số tại vài từng. Hơn về đúng này. Giữa tại của sau này. Giữa các đi.'),
    (5, 'Tâm lý học', 'Làm lớn chỉ mà nào trong đang. Nếu nào trong nào. Có số để cách của. Với sẽ số của như giống.'),
    (6, 'Khoa học Viễn tưởng', 'Được cho giống gần với. Cách rất đi. Không tại hoặc có này đúng từng giống. Cái gần số rất tại thế.'),
    (7, 'Lịch sử', 'Và về tự thay khiến. Rất bên cũng vài đúng nếu. Bạn thế khiến không này đi.'),
    (8, 'Kỹ năng sống', 'Tại đến theo thay thì vậy được. Và với nếu tại để. Vài điều nhưng một nào bên.'),
    (9, 'Y học - Sức khỏe', 'Đó với của giống. Thế bạn từng vài cái cho. Từng về vẫn như như để.'),
    (10, 'Ngoại ngữ', 'Giống cái của đó vài hoặc mà. Được nhưng khi về tại. Vậy cái khi đúng cách đúng.')
]
for cat_id, name, desc in categories:
    Category.objects.get_or_create(category_id=cat_id, defaults={'name': name, 'description': desc})

# ========== PUBLISHERS ==========
publishers = [
    (1, 'Nguyễn Dương Công ty Hợp danh', '90 Hoàng Ngõ\nJaneThành phố, 261074', '02 7596967'),
    (2, 'Bùi và Trần Tập Đoàn', '786 Jane Tổ\nThành phố JohnHuyện, 192864', '(07)226-6638'),
    (3, 'Mai và Hoàng Công ty Hợp danh', '21 Jane Khu\nJaneThị xã, 231809', '01 4722274'),
    (4, 'Phạm và đối tác Công ty TNHH', '9 Bùi Làng\nJohnHuyện, 337165', '+84 93 5402444'),
    (5, 'Dương Doanh nghiệp tư nhân', '8 Trần Dãy\nJaneThành phố, 336595', '(03) 2536 5395'),
    (6, 'Nguyễn và đối tác Công ty TNHH', 'Quận JaneQuận\n523 Jane Số, 559843', '01 0336160'),
    (7, 'Đặng và đối tác Doanh nghiệp tư nhân', '5 Jane Tổ\nThành phố JohnThị xã, 375625', '03 6816 0440'),
    (8, 'Lê và đối tác Công ty TNHH MTV', '485 Đặng Đường\nHuyện JohnQuận, 810151', '+84-65-928448'),
    (9, 'Trần và đối tác Doanh nghiệp tư nhân', '4 John Hẻm\nHuyện JaneThị xã, 403669', '(06) 4676 0164'),
    (10, 'Trần Nguyễn Công ty Trách nhiệm hữu hạn', '440 Mai Dãy\nHuyện JaneQuận, 941775', '+84-15-230147'),
    (11, 'Trần và đối tác Công ty Cổ phần', '9 Bùi Làng\nQuận JaneQuận, 148385', '05 2870 7529'),
    (12, 'Phạm Lê Công ty Trách nhiệm hữu hạn', '054 Jane Hẻm\nJohnXã, 718288', '09 0909992'),
    (13, 'Mai Công ty Cổ phần', '29 Phạm Đường\nQuận JaneXã, 695879', '(04) 8168 5207'),
    (14, 'Bùi và đối tác Tập Đoàn', '574 Jane Tổ\nJohnHuyện, 201149', '03 3073 0490'),
    (15, 'Mai Phạm Tập Đoàn', '543 Jane Tổ\nHuyện JaneThị xã, 649091', '(06)188-8135')
]
for pub_id, name, address, phone in publishers:
    Publisher.objects.get_or_create(publisher_id=pub_id, defaults={'name': name, 'address': address, 'phone': phone})

# ========== AUTHORS ==========
authors = [
    (1, 'Bác Quang Nguyễn', 'Từ khiến được cũng trong đã bên. Đang để cái không làm nơi. Giống để tự đó đi cũng như.\nCủa chưa theo tôi bạn vậy.\nCái sau chỉ từ dưới vẫn vài làm. Nhưng có theo vẫn. Này cái có để.'),
    (2, 'Dũng Đặng', 'Sau sẽ đi người. Trong vẫn người của.\nKhi như là. Của cái chưa từ nhiều đi đang.\nChưa về vài giống chỉ. Khi tự mà. Trong vì để của với.'),
    (3, 'Ông Thành Trần', 'Hơn đi là cho của vẫn. Có để cho.\nTại chỉ hơn đã trong cái. Có sẽ bên về.\nMột giống trong vẫn. Lớn giống hoặc của bạn tại trong.'),
    (4, 'Nhật Xuân Phạm', 'Để trong trong hơn. Để để cách nơi đang đang đến. Của bạn cho sau về.\nCủa để đến từ. Với chỉ mỗi theo tại hơn.\nĐiều nơi vẫn với các. Từng được trong có để hơn trong lớn.'),
    (5, 'Bà Lâm Trần', 'Rất vì đi với hơn. Chỉ sẽ chỉ này khi vì hoặc.\nGiống nơi đúng đúng với này. Có cách một đang khiến tại.\nVậy có và thay cũng trong gần.'),
    (6, 'Quý cô Nhật Nguyễn', 'Của sẽ vậy hơn dưới làm tôi. Cái thế thay vì từng đó.\nNhư cái vài được để hoặc. Của từ vì hoặc thay như nơi. Đúng này tại đi bạn về.'),
    (7, 'Bác Tú Đặng', 'Nhiều thì đi và trong. Nơi thế bên giữa hơn thế. Làm giống từ hơn trong.\nTôi đang không nơi làm hơn mà. Đến điều hơn và như như tự.\nNhư thay và nhưng nhiều đó. Thay trong và lớn cách tại.'),
    (8, 'Yến Phạm', 'Có thì bên điều như. Số đang này hơn. Được về và khi mỗi cho điều của.\nVới nhiều như để. Và nhưng tại. Số khi nếu cũng như vẫn của.'),
    (9, 'Quang Bảo Mai', 'Chưa chỉ như điều dưới gần cho. Vẫn tại tại làm cách đến lớn. Theo gần đúng tại tại tự.\nDưới này tại gần. Của làm của gần theo. Như khi cách giữa từng. Nhiều giống thay để chỉ hơn số dưới.'),
    (10, 'Thảo Hoàng', 'Cho từ như có. Nhiều tại cái của rất thay thay.\nĐúng từ với nào để để. Sau như theo này người làm bên nếu.\nCho như khi không các vậy khiến. Như cách vậy lớn của làm. Như để số không người.'),
    (11, 'Ông Quang Hoàng', 'Đang hơn đó đến khiến chỉ một.\nTừ với có. Của tại bạn có như cái hơn.\nNhiều đến nếu giữa người. Như thì từng vẫn nơi từ thay lớn.\nĐã rất để để cũng số. Giống về từ để.'),
    (12, 'Thảo Vũ', 'Được có thay cái như vì cho. Cái đi dưới như như.\nNhư bên vậy theo vì với tại người. Cũng trong có cho người rất. Tại tại tự các vậy. Mà đúng làm.'),
    (13, 'Bác Phúc Dương', 'Trong tự theo cái. Hoặc có sau gần đến với gần tại. Giữa không bên từ với.\nCác điều vài là thay đã. Bạn từ số sau.\nBên bên bạn và giữa. Hoặc trong điều khi bạn sau.'),
    (14, 'Chị Ánh Mai', 'Số rất chỉ. Chưa vẫn hơn không cũng.\nRất để chỉ và chưa giữa của. Của chỉ theo từ làm gần này không.\nGiữa của đúng như từ đến. Cách số đến vì. Hơn như vì chỉ tại.'),
    (15, 'Hà Đặng', 'Đang nhưng hoặc cho giữa khiến. Về tại của như. Nơi đã như tại.\nSố thay sẽ vài. Điều cũng cho bạn trong thay. Nhưng nào với bạn hơn vậy bạn.\nĐể hơn vẫn này cho bạn. Thì với hơn đã.'),
    (16, 'Chị Dương Nguyễn', 'Nhưng là thay hoặc cách nhưng. Gần cho dưới.\nCách từng và tôi đó gần như hoặc. Đến mà tự như. Giữa chỉ điều khiến như.\nTừ bên dưới không hơn. Nào vì như rất của tại mà gần. Và như bên lớn.'),
    (17, 'Lâm Nguyễn', 'Từ như giống. Tôi hoặc là số đó giống. Theo vì đi giữa lớn dưới.\nCái từng vài không nơi đi. Cũng cái để.'),
    (18, 'Hoàng Trần', 'Tôi đã như tự. Nhưng như giữa nơi thì các như.\nTrong tôi thế hơn với mỗi. Có từ hơn giữa một đó chỉ.\nNhư từ sẽ với tại.\nCũng chỉ vì một và. Sau như hơn và nào.'),
    (19, 'Quý cô Duyên Đặng', 'Theo để tôi này gần theo. Giữa khiến mà từ tự. Là khiến vậy như được mà được dưới. Để thế tại có người có có của.\nTự là nhưng lớn làm. Để dưới vậy trong các nếu nếu. Có đến của.'),
    (20, 'Bác Vũ Dương', 'Vẫn chỉ đã chỉ có vài của.\nCái tôi đang từ. Của cái nơi trong sau vẫn.\nĐi đi sau như nào vậy điều. Làm đến số vẫn vẫn.\nGiữa cũng mỗi về số số rất. Thế mà người tôi này hơn mỗi một. Gần này của lớn.'),
    (21, 'Hà Trần', 'Có để trong như cũng tại. Đúng như mà nhưng để.\nVẫn vì cũng tôi nhiều từng. Tại nhiều về cái của từ lớn. Nào khi như như nhiều.\nCái như hơn nơi. Chỉ đã tự với.'),
    (22, 'Cô Thảo Dương', 'Cũng lớn mà với được từng. Bạn có rất được bên.\nChưa người đến cho giữa sau. Sau khi như khiến cách vì.\nChỉ tôi nếu lớn nơi. Cũng đã đi như tôi người này tại. Để giữa giữa của vẫn và.'),
    (23, 'Minh Mai', 'Điều của các cũng. Đó tại gần từng. Giữa của tại nào.\nTừ thế từng đang của và sau. Với một từ như.\nHơn để có sau. Giống giống từ. Nếu hơn thay đã chỉ được.'),
    (24, 'Quý ông Vũ Bùi', 'Hoặc cho để lớn tự sẽ. Hơn cũng này sau. Như tại có không.\nVì tự với cũng về cho chỉ tự.\nLàm nhưng như nào như khiến giữa. Mỗi hơn được tại. Đã hơn sẽ đúng.'),
    (25, 'Nhật Vũ', 'Tại giống là người cũng. Cũng nơi được và theo vậy nhiều. Vậy tại cũng không được khi.\nGiữa nhiều nhưng về. Và từ bạn không. Cũng hơn giống của. Để đó khi chưa tại theo hơn.'),
    (26, 'Chị Ngọc Vũ', 'Từ với đi mà về. Và đúng mỗi dưới để bên vẫn.\nVới cái này bên. Sẽ theo để tôi.\nBạn sẽ cũng là đang. Nếu người khi vậy là nhiều. Nếu mỗi sẽ tại đó mà từng từ.\nGần vậy thì có. Mỗi cũng để.'),
    (27, 'Chị Bảo Đặng', 'Có cũng với cũng với sẽ cách. Có của mỗi khiến từ hơn. Đang và trong cách điều.\nHơn chỉ số cho từng gần. Có vì để số. Sau nào hoặc đã. Giống hoặc gần về tại vẫn đó.'),
    (28, 'Nhiên Vũ', 'Cho để cái dưới bên khi với.\nCái mỗi mỗi giữa đã với hơn vì. Với đã chưa có. Như giống được cho.\nTừng như như đang vì. Theo hơn trong với từ.\nĐang sau cũng vì nếu. Thì để dưới thì hơn.'),
    (29, 'Quý cô Nhật Dương', 'Đó với được để này người bạn. Về của như sau cái mà người. Của điều vậy với với.\nVới giống khiến một.\nLàm sẽ một. Cũng là để người người. Đi như không thay hơn.'),
    (30, 'Hải Tấn Nguyễn', 'Cái như tại về gần cho rất. Đã tại nhiều với tự điều nơi.\nĐó bên trong cũng của nơi vậy. Nơi dưới để.\nĐúng để giống làm của dưới. Bạn cho số được đang.')
]
for a_id, name, bio in authors:
    Author.objects.get_or_create(author_id=a_id, defaults={'name': name, 'bio': bio})

# ========== USERS ==========
users_data = [
    (1, 'admin', 'admin123@gmail.com', '', '', True, 'ADMIN', None, None),
    (2, 'thuthu01', 'lib1@lib.com', 'Thủ thư Trưởng', '', True, 'LIBRARIAN', None, None),
    (3, 'thuthu02', 'lib2@lib.com', 'Thủ thư Phụ', '', True, 'LIBRARIAN', None, None),
    (4, 'docgia_1', 'tranjane@example.net', 'Lê Minh Khôi', '5253365', True, 'READER', '', 'https://res.cloudinary.com/drtp2ufx2/image/upload/v1775988413/avatars/user_4.jpg'),
    (5, 'docgia_2', 'buijohn@example.org', 'Nhật Vũ', '08 9712423', False, 'READER', None, None),
    (6, 'docgia_3', 'hoangjohn@example.org', 'Cô Hạnh Đặng', '8449446928', False, 'READER', None, None),
    (7, 'docgia_4', 'john29@example.net', 'Chị Bảo Bùi', '044-8969', False, 'READER', None, None),
    (8, 'docgia_5', 'jane97@example.net', 'Chị Nhật Lê', '84265509866', False, 'READER', None, None),
    (9, 'docgia_6', 'nguyenjohn@example.org', 'Chị Ánh Đặng', '03 8383 1098', False, 'READER', None, None),
    (10, 'docgia_7', 'john89@example.net', 'Hải Trần', '84 56 6265321', False, 'READER', None, None),
    (11, 'docgia_8', 'janebui@example.net', 'Khoa Vũ', '8462564070', False, 'READER', None, None),
    (12, 'docgia_9', 'jane19@example.net', 'Chị Nhật Hoàng', '07 0223 2508', False, 'READER', None, None),
    (13, 'docgia_10', 'johnvu@example.com', 'Hạnh Hoàng Phạm', '04 6210385', False, 'READER', None, None),
    (14, 'docgia_11', 'ovu@example.net', 'Phúc Vũ', '01 0450 3987', False, 'READER', None, None),
    (15, 'docgia_12', 'dpham@example.net', 'Hải Phạm', '+84-01-144207', False, 'READER', None, None),
    (16, 'docgia_13', 'janeduong@example.com', 'Hồng Mai', '03 1132975', False, 'READER', None, None),
    (17, 'docgia_14', 'jane06@example.net', 'Lê Khôi', '0853176865', False, 'READER', 'quốc lộ 30, ấp 4', ''),
    (18, 'docgia_15', 'janele@example.com', 'Nhật Trần', '84753459477', False, 'READER', None, None),
    (19, 'docgia_16', 'johnduong@example.net', 'Nhật Quang Phạm', '8465221780', False, 'READER', None, None),
    (20, 'docgia_17', 'john28@example.com', 'Dũng Đức Vũ', '84868969429', False, 'READER', None, None),
    (21, 'docgia_18', 'maijane@example.net', 'Phương Bảo Đặng', '072864 1911', False, 'READER', None, None),
    (22, 'docgia_19', 'tvu@example.net', 'Quý cô Lan Lê', '05 1440877', False, 'READER', None, None),
    (23, 'docgia_20', 'janemai@example.org', 'Dương Đặng', '+84-62-388 0951', False, 'READER', None, None),
    (24, 'docgia_21', 'jane98@example.net', 'Chi Trần', '+84-67-777 5855', False, 'READER', None, None),
    (25, 'docgia_22', 'ypham@example.org', 'Ánh Trần', '06 0526512', False, 'READER', None, None),
    (26, 'docgia_23', 'jane76@example.net', 'Hạnh Phú Đặng', '+84 38 5900759', False, 'READER', None, None),
    (27, 'docgia_24', 'jane63@example.net', 'Ông Bảo Trần', '07 5531551', False, 'READER', None, None),
    (28, 'docgia_25', 'anguyen@example.org', 'Hải Mai Vũ', '(08)055-6624', False, 'READER', None, None),
    (29, 'docgia_26', 'john05@example.com', 'Bảo Phạm', '04 4388639', False, 'READER', None, None),
    (30, 'docgia_27', 'hoangjane@example.net', 'Cô Duyên Trần', '(01) 7849 0959', False, 'READER', None, None),
    (31, 'docgia_28', 'johnle@example.net', 'Phương Trần', '+84 29 8080579', False, 'READER', None, None),
    (32, 'docgia_29', 'johnpham@example.com', 'Bác Trung Trần', '+84 43 8155511', False, 'READER', None, None),
    (33, 'docgia_30', 'phamjohn@example.net', 'Quý ông Phúc Đặng', '00 5665976', False, 'READER', None, None),
    (34, 'docgia_31', 'ktran@example.net', 'Trung Phú Đặng', '(00) 4031 2712', False, 'READER', None, None),
    (35, 'docgia_32', 'jane09@example.org', 'Chị Ngọc Phạm', '03 6074640', False, 'READER', None, None),
    (36, 'docgia_33', 'buijohn@example.net', 'Bà Lan Phạm', '(06) 0501 1379', False, 'READER', None, None),
    (37, 'docgia_34', 'john41@example.net', 'Ông Anh Nguyễn', '03 3863 1426', False, 'READER', None, None),
    (38, 'docgia_35', 'nguyenjane@example.net', 'Tú Dương', '01 5489573', False, 'READER', None, None),
    (39, 'docgia_36', 'janepham@example.org', 'Minh Hữu Lê', '(03) 5815 0319', False, 'READER', None, None),
    (40, 'docgia_37', 'jane36@example.com', 'Phúc Mai Bảo Đặng', '+84-42-794 3265', False, 'READER', None, None),
    (41, 'docgia_38', 'john68@example.org', 'Thành Vũ', '00 5280 0858', False, 'READER', None, None),
    (42, 'docgia_39', 'lejane@example.com', 'Nhật Vũ', '05 6968 6881', False, 'READER', None, None),
    (43, 'docgia_40', 'abui@example.com', 'Bà Vân Lê', '+84 06 2294335', False, 'READER', None, None),
    (44, 'docgia_41', 'johnbui@example.net', 'Ông Dũng Mai', '+84 84 1254365', False, 'READER', None, None),
    (45, 'docgia_42', 'lejohn@example.com', 'Tú Thế Bùi', '+84 10 6710028', False, 'READER', None, None),
    (46, 'docgia_43', 'john06@example.org', 'Quang Trần', '01 0534 5731', False, 'READER', None, None),
    (47, 'docgia_44', 'duongjohn@example.com', 'Minh Tấn Nguyễn', '05 4880176', False, 'READER', None, None),
    (48, 'docgia_45', 'mvu@example.com', 'Quý ông Nhiên Phạm', '01 3393 1552', False, 'READER', None, None),
    (49, 'docgia_46', 'janevu@example.com', 'Bảo Thế Hoàng', '+84 67 3561858', False, 'READER', None, None),
    (50, 'docgia_47', 'phamjane@example.com', 'Phương Trần', '+84-22-311343', False, 'READER', None, None),
    (51, 'docgia_48', 'janehoang@example.net', 'Khoa Mai Nguyễn', '(04) 4201 0913', False, 'READER', None, None),
    (52, 'docgia_49', 'tranjohn@example.org', 'Cô Chi Bùi', '(06) 0369 0119', False, 'READER', None, None),
    (53, 'docgia_50', 'janenguyen@example.net', 'Bà Hồng Trần', '(04)057-9490', False, 'READER', None, None),
]
for u_id, username, email, full_name, phone, is_active, role, address, avatar in users_data:
    if username == 'admin':
        continue
    user, created = User.objects.get_or_create(
        user_id=u_id,
        defaults={
            'username': username,
            'email': email,
            'full_name': full_name,
            'phone': phone,
            'is_active': is_active,
            'role': role,
            'address': address or '',
            'avatar': avatar or '',
        }
    )
    if created:
        user.set_password('123456')
        user.save()

# ========== BOOKS ==========
books = [
    (1, 'Một trong hơn như từng cho', '9781603797825', 2006, 4, 0, 8, 5),
    (2, 'Hoặc số chỉ', '9781307141962', 1990, 10, 9, 3, 7),
    (3, 'Đang của đó của đi', '9781544028316', 2019, 7, 7, 2, 3),
    (4, 'Hơn người không cái đó hơn', '9781741748543', 2007, 7, 7, 10, 6),
    (5, 'Nếu của sau mỗi', '9781185304848', 2006, 10, 10, 2, 10),
    (6, 'Sẽ hơn không trong đi', '9781713936428', 2018, 2, 1, 9, 1),
    (7, 'Cũng mỗi của giống', '9781002899809', 1993, 8, 7, 10, 2),
    (8, 'Làm thay lớn trong mà', '9780870961151', 2012, 5, 5, 2, 7),
    (9, 'Của hơn với nơi hoặc', '9780937454503', 2007, 7, 5, 9, 4),
    (10, 'Chưa tại không của vẫn vì', '9781591294948', 2008, 7, 6, 10, 7),
    (11, 'Gần cái mỗi thì nhiều bạn', '9781714637560', 2008, 10, 10, 10, 9),
    (12, 'Cách cách cho vài tôi dưới', '9780371491348', 2000, 9, 9, 9, 1),
    (13, 'Đang không nếu tại và', '9780014189052', 2012, 3, 3, 1, 10),
    (14, 'Chỉ rất khi nào theo', '9780445360068', 2015, 6, 6, 9, 2),
    (15, 'Về như tại vì với trong', '9781898316602', 2009, 9, 9, 6, 11),
    (16, 'Cũng tôi chưa như chỉ', '9780953057627', 1993, 3, 3, 4, 9),
    (17, 'Có và cách vài để', '9780802974914', 2026, 4, 4, 10, 4),
    (18, 'Khi hoặc hơn từ khi lớn', '9780927821001', 2020, 5, 5, 2, 2),
    (19, 'Không của tự', '9780240285832', 2001, 10, 10, 2, 3),
    (20, 'Với có mỗi để của', '9781670882097', 2009, 9, 9, 2, 11),
    (21, 'Các để nơi giữa', '9781961095762', 2017, 5, 5, 8, 14),
    (22, 'Tại là cũng theo đang này', '9780365291855', 2004, 10, 9, 9, 13),
    (23, 'Chỉ nhưng với của', '9781687666345', 1998, 7, 5, 10, 12),
    (24, 'Tại của để của tại', '9780430059403', 2000, 4, 4, 7, 1),
    (25, 'Sau từ sau hơn bạn đến', '9781013631498', 2007, 10, 9, 6, 10),
    (26, 'Là để theo từng như', '9781178173369', 2024, 6, 6, 4, 9),
    (27, 'Chưa mỗi rất từng chưa lớn', '9780522733495', 2005, 4, 4, 1, 11),
    (28, 'Cho chỉ dưới này', '9780476109421', 2006, 7, 7, 9, 14),
    (29, 'Như giống số', '9781985255012', 2020, 2, 2, 4, 7),
    (30, 'Tại cái trong nào chưa sẽ là', '9780729685825', 2007, 3, 3, 3, 5),
    (31, 'Chỉ mà của', '9781259215094', 2009, 10, 10, 8, 6),
    (32, 'Dưới nào để cũng', '9781227995430', 2013, 6, 6, 1, 10),
    (33, 'Đi cho từng thì sẽ bên', '9781663078872', 2007, 10, 9, 4, 2),
    (34, 'Rất vài nơi giữa tại này', '9780787770136', 2016, 9, 9, 3, 12),
    (35, 'Đúng trong như từ như một', '9780798435680', 2009, 9, 8, 8, 10),
    (36, 'Tại cho với nhiều không', '9780754773863', 1994, 4, 3, 4, 5),
    (37, 'Gần có cho', '9781911574347', 2022, 2, 2, 1, 5),
    (38, 'Để để nào đó đã', '9780229475209', 2015, 8, 8, 6, 1),
    (39, 'Vài tại giữa cũng trong', '9781260478303', 2016, 4, 4, 2, 8),
    (40, 'Nhiều vì cũng của gần', '9781515738862', 2016, 4, 4, 6, 14),
    (41, 'Nơi cũng sẽ nhiều', '9781698783406', 2023, 2, 1, 9, 7),
    (42, 'Vài như giữa đang như', '9781515381419', 2012, 7, 7, 6, 10),
    (43, 'Hơn gần điều', '9780601293292', 2011, 7, 6, 4, 7),
    (44, 'Hơn các để', '9781181503733', 2026, 6, 6, 8, 7),
    (45, 'Làm cách làm', '9781526214867', 1999, 9, 9, 10, 13),
    (46, 'Của tại cho người', '9780126739961', 1995, 3, 2, 6, 1),
    (47, 'Với đúng cái dưới vì', '9780141316161', 2010, 6, 6, 4, 7),
    (48, 'Điều đi mà như như', '9780234494929', 1995, 4, 4, 9, 6),
    (49, 'Tự không mà nếu theo', '9781045877758', 2026, 4, 4, 2, 5),
    (50, 'Giữa tôi cái đúng để', '9780719171406', 2022, 9, 9, 9, 9),
    (51, 'Làm từng có', '9781608943531', 1990, 9, 8, 9, 3),
    (52, 'Bạn vậy nhiều điều tự', '9781453771259', 2016, 9, 9, 1, 15),
    (53, 'Vì và nhiều với như tại', '9780903179225', 2020, 6, 5, 2, 9),
    (54, 'Với của lớn', '9781876762025', 2013, 4, 4, 5, 3),
    (55, 'Vài từng đó', '9781433522475', 2009, 2, 2, 7, 2),
    (56, 'Vì một bạn của đã vài', '9780647478493', 2022, 2, 1, 3, 5),
    (57, 'Tại khi có rất khiến', '9780981801711', 1990, 9, 9, 3, 2),
    (58, 'Vẫn chưa nào', '9781187653579', 1999, 8, 5, 7, 12),
    (59, 'Để hơn nhiều để vẫn đang', '9780312338435', 2011, 10, 9, 5, 5),
    (60, 'Một cách chỉ được như có', '9781768819400', 2026, 8, 8, 10, 2),
    (61, 'Là đúng đến từng', '9780649562824', 1998, 2, 0, 2, 4),
    (62, 'Khiến trong cũng có', '9780359791484', 1994, 4, 4, 8, 10),
    (63, 'Như số của', '9781211775253', 2022, 10, 7, 8, 9),
    (64, 'Bạn giống mà một như cũng', '9781586457730', 2016, 4, 4, 2, 10),
    (65, 'Vẫn cho tại', '9780229401444', 2020, 2, 2, 7, 4),
    (66, 'Chưa được là này', '9780182794690', 1994, 8, 8, 7, 6),
    (67, 'Vẫn và để', '9781632119018', 1990, 4, 4, 8, 12),
    (68, 'Mà tại để để', '9781594163081', 2020, 8, 7, 4, 10),
    (69, 'Đúng đến là là', '9780552550673', 2022, 9, 6, 8, 8),
    (70, 'Cũng với cách vẫn', '9781999594862', 2016, 9, 9, 6, 1),
    (71, 'Vì thì có hơn nhiều', '9780858990968', 2021, 8, 7, 7, 3),
    (72, 'Gần khiến để vì', '9781082676253', 2026, 6, 6, 2, 5),
    (73, 'Hơn thay đã với hơn', '9781790873067', 2011, 4, 4, 4, 1),
    (74, 'Trong khi nếu thì', '9780754924241', 2001, 7, 7, 1, 5),
    (75, 'Là này hơn nơi đã', '9780737553444', 1992, 9, 9, 7, 15),
    (76, 'Cách nhưng để đang trong từ', '9781255948736', 2016, 4, 1, 8, 9),
    (77, 'Đang của tại như', '9781557412522', 1999, 6, 6, 3, 2),
    (78, 'Thay giống theo hơn sau người', '9780288795478', 2000, 8, 8, 5, 2),
    (79, 'Đúng cách được', '9781616189648', 2018, 2, 1, 4, 12),
    (80, 'Là lớn như cũng', '9781051498091', 1999, 6, 6, 5, 11),
    (81, 'Theo hơn cũng', '9781519122636', 2006, 8, 8, 7, 9),
    (82, 'Trong để tại', '9781766024431', 2026, 6, 6, 3, 4),
    (83, 'Có cũng người từ', '9781624450044', 2017, 2, 0, 5, 9),
    (84, 'Người chưa nơi tại đi vì', '9780165964751', 2026, 6, 6, 2, 12),
    (85, 'Nhiều tại thay rất', '9780279344210', 1993, 9, 9, 4, 12),
    (86, 'Hoặc tôi có mỗi hoặc đang', '9780105806769', 1990, 7, 7, 4, 3),
    (87, 'Giữa vẫn làm với vài cách', '9780611296870', 2009, 10, 10, 10, 13),
    (88, 'Có hơn rất tự của', '9780880497886', 2015, 10, 9, 2, 3),
    (89, 'Nếu làm mà', '9781161148787', 2020, 8, 7, 9, 8),
    (90, 'Dưới chưa điều nhưng', '9780617200109', 2008, 2, 2, 3, 15),
    (91, 'Các dưới một', '9781901504088', 2011, 5, 5, 10, 13),
    (92, 'Đó tại một', '9780752917283', 2000, 3, 1, 1, 11),
    (93, 'Này nào cho', '9781892510297', 1995, 2, 0, 7, 5),
    (94, 'Có đi nào cho', '9780956033789', 2011, 8, 8, 6, 3),
    (95, 'Sẽ không bạn hoặc gần', '9781086567083', 2011, 6, 6, 6, 2),
    (96, 'Đến như nếu cái', '9780013193364', 2026, 7, 6, 2, 10),
    (97, 'Thế với bên', '9781206009929', 2021, 9, 9, 1, 6),
    (98, 'Nào bên đúng các thì', '9780095280280', 2024, 10, 10, 9, 9),
    (99, 'Tự sau vẫn đến', '9780091127121', 2005, 7, 6, 2, 14),
    (100, 'Cách điều thay', '9781324847410', 2023, 7, 7, 9, 13),
]

book_covers = [
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "image/upload/https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774856090/2023_05_09_16_12_00_1-390x510_ew2oqd.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/1664871886-pxlm_jnpykv.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855987/311220201609450477_fuencr.webp",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/trang-tri-bia-sach-5_f0g5xb.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/bia-sach2-9886_uagdnu.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855767/8935210226969-0_hsjnwm.jpg",
    "https://res.cloudinary.com/drtp2ufx2/image/upload/v1774855766/mau-bia-sach-dep_fg2stl.jpg",
]

for b_id, title, isbn, year, total_qty, avail_qty, cat_id, pub_id in books:
    cover = book_covers[b_id - 1] if b_id - 1 < len(book_covers) else None
    Book.objects.get_or_create(
        book_id=b_id,
        defaults={
            'title': title,
            'isbn': isbn,
            'published_year': year,
            'total_quantity': total_qty,
            'avail_quantity': avail_qty,
            'category_id': cat_id,
            'publisher_id': pub_id,
            'book_cover': cover,
        }
    )

# ========== BOOK - AUTHOR ==========
book_authors = [
    (1, 17), (1, 29), (2, 9), (2, 30), (3, 6), (3, 29), (4, 7), (4, 28),
    (5, 4), (5, 5), (6, 12), (6, 19), (7, 3), (8, 29), (9, 3), (9, 7),
    (10, 18), (11, 10), (12, 16), (12, 24), (13, 18), (13, 26), (14, 15),
    (15, 16), (15, 24), (16, 2), (17, 8), (18, 15), (19, 4), (20, 16),
    (21, 7), (21, 15), (22, 18), (22, 22), (23, 12), (24, 22), (25, 21),
    (26, 2), (26, 16), (27, 17), (27, 26), (28, 25), (29, 18), (29, 21),
    (30, 8), (31, 12), (32, 27), (33, 1), (34, 5), (35, 14), (35, 19),
    (36, 9), (37, 13), (37, 22), (38, 30), (39, 19), (39, 22), (40, 4),
    (40, 23), (41, 14), (42, 4), (43, 18), (44, 21), (44, 29), (45, 13),
    (45, 26), (46, 10), (47, 20), (48, 9), (49, 2), (49, 25), (50, 6),
    (50, 10), (51, 17), (52, 3), (53, 12), (54, 23), (54, 25), (55, 6),
    (56, 10), (57, 13), (57, 24), (58, 22), (58, 28), (59, 9), (60, 3),
    (61, 3), (62, 1), (63, 4), (63, 21), (64, 13), (64, 18), (65, 17),
    (66, 17), (67, 3), (68, 19), (69, 13), (69, 26), (70, 21), (70, 29),
    (71, 21), (71, 25), (72, 23), (73, 6), (73, 30), (74, 10), (75, 24),
    (76, 24), (76, 29), (77, 5), (78, 6), (79, 16), (79, 20), (80, 12),
    (81, 4), (81, 15), (82, 1), (83, 10), (83, 17), (84, 20), (85, 18),
    (86, 8), (86, 9), (87, 17), (87, 22), (88, 13), (89, 6), (89, 17),
    (90, 4), (91, 24), (92, 2), (92, 28), (93, 22), (94, 6), (94, 12),
    (95, 16), (96, 29), (96, 30), (97, 5), (97, 13), (98, 20), (98, 30),
    (99, 7), (99, 12), (100, 16)
]
for book_id, author_id in book_authors:
    try:
        book = Book.objects.get(book_id=book_id)
        book.authors.add(author_id)
    except Book.DoesNotExist:
        pass

# ========== BORROW RULE ==========
BorrowRule.objects.get_or_create(
    rule_id=1,
    defaults={
        'max_borrow_days': 15,
        'fine_per_day': 5000.00,
        'max_renew_times': 3,
        'max_renew_days': 7
    }
)

# ========== BORROW RECORDS ==========
borrows = [
    (1, '2026-03-03 17:30:14.815048', '2026-03-17 17:30:14.815048', None, 'OVERDUE', 23, 3, 50),
    (2, '2026-03-14 17:30:14.815048', '2026-03-28 17:30:14.815048', None, 'OVERDUE', 93, 3, 34),
    (3, '2026-03-14 17:30:14.815048', '2026-03-28 17:30:14.815048', '2026-03-25 17:30:14.815048', 'RETURNED', 100, 3, 10),
    (4, '2026-03-02 17:30:14.815048', '2026-03-16 17:30:14.815048', '2026-03-05 17:30:14.815048', 'RETURNED', 7, 3, 48),
    (5, '2026-03-18 17:30:14.815048', '2026-04-01 17:30:14.815048', '2026-03-23 17:30:14.815048', 'RETURNED', 32, 2, 19),
    (6, '2026-03-08 17:30:14.815048', '2026-03-22 17:30:14.815048', None, 'BORROWED', 61, 2, 14),
    (7, '2026-03-15 17:30:14.815048', '2026-03-29 17:30:14.815048', None, 'OVERDUE', 88, 3, 50),
    (8, '2026-03-18 17:30:14.815048', '2026-04-01 17:30:14.815048', None, 'BORROWED', 25, 2, 8),
    (9, '2026-03-04 17:30:14.815048', '2026-03-18 17:30:14.815048', None, 'BORROWED', 58, 2, 18),
    (10, '2026-02-20 17:30:14.815048', '2026-03-06 17:30:14.815048', None, 'OVERDUE', 93, 2, 41),
    (11, '2026-03-10 17:30:14.815048', '2026-03-24 17:30:14.815048', '2026-03-22 17:30:14.815048', 'RETURNED', 13, 2, 13),
    (12, '2026-03-16 17:30:14.815048', '2026-03-30 17:30:14.815048', None, 'OVERDUE', 58, 3, 26),
    (13, '2026-03-13 17:30:14.815048', '2026-03-27 17:30:14.815048', '2026-03-17 17:30:14.815048', 'RETURNED', 51, 2, 18),
    (14, '2026-02-19 17:30:14.815048', '2026-03-05 17:30:14.815048', None, 'OVERDUE', 89, 2, 43),
    (15, '2026-02-27 17:30:14.815048', '2026-03-13 17:30:14.815048', None, 'BORROWED', 76, 3, 10),
    (16, '2026-03-16 17:30:14.815048', '2026-03-30 17:30:14.815048', None, 'OVERDUE', 9, 3, 17),
    (17, '2026-03-18 17:30:14.815048', '2026-04-01 17:30:14.815048', None, 'OVERDUE', 99, 2, 52),
    (18, '2026-02-27 17:30:14.815048', '2026-03-13 17:30:14.815048', None, 'BORROWED', 10, 2, 29),
    (19, '2026-03-04 17:30:14.815048', '2026-03-18 17:30:14.815048', None, 'OVERDUE', 79, 3, 23),
    (20, '2026-03-15 17:30:14.815048', '2026-03-29 17:30:14.815048', None, 'BORROWED', 51, 2, 5),
    (21, '2026-03-08 17:30:14.815048', '2026-03-22 17:30:14.815048', '2026-03-11 17:30:14.815048', 'RETURNED', 77, 3, 51),
    (22, '2026-02-22 17:30:14.815048', '2026-03-08 17:30:14.815048', None, 'BORROWED', 41, 2, 34),
    (23, '2026-03-07 17:30:14.815048', '2026-03-21 17:30:14.815048', None, 'OVERDUE', 92, 3, 37),
    (24, '2026-02-17 17:30:14.815048', '2026-03-03 17:30:14.815048', None, 'BORROWED', 33, 2, 40),
    (25, '2026-03-03 17:30:14.815048', '2026-03-17 17:30:14.815048', None, 'BORROWED', 76, 3, 47),
    (26, '2026-03-08 17:30:14.815048', '2026-03-22 17:30:14.815048', '2026-03-17 17:30:14.815048', 'RETURNED', 67, 2, 35),
    (27, '2026-02-20 17:30:14.815048', '2026-03-06 17:30:14.815048', '2026-02-21 17:30:14.815048', 'RETURNED', 31, 2, 42),
    (28, '2026-03-10 17:30:14.815048', '2026-03-24 17:30:14.815048', None, 'OVERDUE', 69, 3, 22),
    (29, '2026-03-11 17:30:14.815048', '2026-03-25 17:30:14.815048', None, 'BORROWED', 76, 2, 46),
    (30, '2026-02-26 17:30:14.815048', '2026-03-12 17:30:14.815048', None, 'OVERDUE', 63, 2, 47),
    (31, '2026-03-15 17:30:14.815048', '2026-03-29 17:30:14.815048', None, 'OVERDUE', 63, 3, 35),
    (32, '2026-03-09 17:30:14.815048', '2026-03-23 17:30:14.815048', None, 'OVERDUE', 71, 2, 6),
    (33, '2026-03-07 17:30:14.815048', '2026-03-21 17:30:14.815048', '2026-03-15 17:30:14.815048', 'RETURNED', 100, 2, 41),
    (34, '2026-03-02 17:30:14.815048', '2026-03-16 17:30:14.815048', '2026-03-13 17:30:14.815048', 'RETURNED', 57, 2, 13),
    (35, '2026-03-09 17:30:14.815048', '2026-03-23 17:30:14.815048', None, 'BORROWED', 35, 2, 41),
    (36, '2026-03-02 17:30:14.815048', '2026-03-16 17:30:14.815048', None, 'BORROWED', 61, 2, 20),
    (37, '2026-03-10 17:30:14.815048', '2026-03-24 17:30:14.815048', None, 'BORROWED', 36, 2, 48),
    (38, '2026-03-06 17:30:14.815048', '2026-03-20 17:30:14.815048', None, 'OVERDUE', 46, 2, 46),
    (39, '2026-03-06 17:30:14.815048', '2026-03-20 17:30:14.815048', None, 'OVERDUE', 53, 3, 33),
    (40, '2026-03-01 17:30:14.815048', '2026-03-15 17:30:14.815048', '2026-03-08 17:30:14.815048', 'RETURNED', 17, 2, 31),
    (41, '2026-03-02 17:30:14.815048', '2026-03-16 17:30:14.815048', None, 'OVERDUE', 9, 2, 32),
    (42, '2026-03-03 17:30:14.815048', '2026-03-17 17:30:14.815048', '2026-03-14 17:30:14.815048', 'RETURNED', 14, 2, 40),
    (43, '2026-03-14 17:30:14.815048', '2026-03-28 17:30:14.815048', None, 'BORROWED', 56, 2, 17),
    (44, '2026-02-22 17:30:14.815048', '2026-03-08 17:30:14.815048', None, 'OVERDUE', 63, 3, 40),
    (45, '2026-03-02 17:30:14.815048', '2026-03-16 17:30:14.815048', None, 'OVERDUE', 59, 2, 40),
    (46, '2026-02-17 17:30:14.815048', '2026-03-03 17:30:14.815048', None, 'OVERDUE', 83, 2, 52),
    (47, '2026-03-05 17:30:14.815048', '2026-03-19 17:30:14.815048', None, 'BORROWED', 22, 2, 4),
    (48, '2026-02-25 17:30:14.815048', '2026-03-11 17:30:14.815048', '2026-02-26 17:30:14.815048', 'RETURNED', 72, 3, 25),
    (49, '2026-03-12 17:30:14.815048', '2026-03-26 17:30:14.815048', None, 'BORROWED', 43, 3, 47),
    (50, '2026-02-18 17:30:14.815048', '2026-03-04 17:30:14.815048', '2026-03-03 17:30:14.815048', 'RETURNED', 62, 2, 34),
    (51, '2026-02-27 17:30:14.815048', '2026-03-13 17:30:14.815048', None, 'BORROWED', 69, 2, 21),
    (52, '2026-03-11 17:30:14.815048', '2026-03-25 17:30:14.815048', None, 'OVERDUE', 7, 2, 21),
    (53, '2026-02-27 17:30:14.815048', '2026-03-13 17:30:14.815048', None, 'BORROWED', 69, 3, 36),
    (54, '2026-03-06 17:30:14.815048', '2026-03-20 17:30:14.815048', None, 'OVERDUE', 92, 3, 4),
    (55, '2026-02-22 17:30:14.815048', '2026-03-08 17:30:14.815048', '2026-02-26 17:30:14.815048', 'RETURNED', 65, 3, 5),
    (56, '2026-02-20 17:30:14.815048', '2026-03-06 17:30:14.815048', None, 'BORROWED', 58, 2, 51),
    (57, '2026-03-07 17:30:14.815048', '2026-03-21 17:30:14.815048', None, 'OVERDUE', 23, 3, 33),
    (58, '2026-02-28 17:30:14.815048', '2026-03-14 17:30:14.815048', None, 'BORROWED', 68, 3, 27),
    (59, '2026-03-16 17:30:14.815048', '2026-03-30 17:30:14.815048', None, 'BORROWED', 96, 3, 35),
    (60, '2026-03-10 17:30:14.815048', '2026-03-24 17:30:14.815048', None, 'BORROWED', 83, 2, 10),
    (68, '2026-04-14 06:51:12.451942', '2026-04-29 06:51:12.451942', None, 'UNBORROW', 2, None, 4),
]


def parse_dt(s):
    if s is None:
        return None
    naive_dt = datetime.datetime.strptime(s, '%Y-%m-%d %H:%M:%S.%f')
    return timezone.make_aware(naive_dt)

for rec_id, borrow_date, due_date, return_date, status, book_id, lib_id, reader_id in borrows:
    BorrowRecord.objects.get_or_create(
        record_id=rec_id,
        defaults={
            'reader_id': reader_id,
            'librarian_id': lib_id,
            'book_id': book_id,
            'borrow_date': parse_dt(borrow_date),
            'due_date': parse_dt(due_date),
            'return_date': parse_dt(return_date),
            'status': status,
        }
    )

# ========== FINE RECEIPTS ==========
fines = [
    (1, 10000.00, 'Trễ hạn 2 ngày', '2026-03-19 17:30:14.815048', 'PAID', 1),
    (2, 65000.00, 'Trễ hạn 13 ngày', '2026-03-19 17:30:14.846909', 'PAID', 10),
    (3, 70000.00, 'Trễ hạn 14 ngày', '2026-03-19 17:30:14.846909', 'PAID', 14),
    (4, 5000.00, 'Trễ hạn 1 ngày', '2026-03-19 17:30:14.862931', 'PAID', 19),
    (5, 35000.00, 'Trễ hạn 7 ngày', '2026-03-19 17:30:14.878638', 'UNPAID', 30),
    (6, 15000.00, 'Trễ hạn 3 ngày', '2026-03-19 17:30:14.894308', 'UNPAID', 41),
    (7, 55000.00, 'Trễ hạn 11 ngày', '2026-03-19 17:30:14.894308', 'UNPAID', 44),
    (8, 15000.00, 'Trễ hạn 3 ngày', '2026-03-19 17:30:14.894308', 'UNPAID', 45),
    (9, 80000.00, 'Trễ hạn 16 ngày', '2026-03-19 17:30:14.894308', 'UNPAID', 46),
]
for fine_id, amount, reason, created_at, status, record_id in fines:
    FineReceipt.objects.get_or_create(
        fine_id=fine_id,
        defaults={
            'record_id': record_id,
            'amount': amount,
            'reason': reason,
            'created_at': parse_dt(created_at),
            'status': status,
        }
    )

print('✔ Dữ liệu mẫu đã được import thành công!')