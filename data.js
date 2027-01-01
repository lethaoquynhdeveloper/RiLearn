// ==================== COMPLETE VOCABULARY DATA ====================
const VOCAB_DATA = [
  // Unit 1
  { en: "cross", pos: "v", vi: "băng qua", note: "", exEn: "Some people are crossing the road.", exVi: "Một vài người đang băng qua đường.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "hide", pos: "v", vi: "trốn, ẩn nấp", note: "", exEn: "She's hiding behind a tree.", exVi: "Cô ấy đang trốn sau cái cây.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "scratch", pos: "v", vi: "gãi", note: "", exEn: "He's scratching his head.", exVi: "Anh ấy đang gãi đầu.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "take a picture", pos: "phrase", vi: "chụp ảnh", note: "", exEn: "She's taking a picture of the flowers.", exVi: "Cô ấy đang chụp ảnh những bông hoa.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "tie", pos: "v", vi: "buộc, thắt", note: "", exEn: "He's tying a shoelace.", exVi: "Anh ấy đang buộc dây giày.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "wave", pos: "v", vi: "vẫy tay", note: "", exEn: "Some people are waving to somebody.", exVi: "Một vài người đang vẫy tay với ai đó.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "make so much noise", pos: "phrase", vi: "làm quá nhiều tiếng ồn", note: "", exEn: "Please don't make so much noise. I'm trying to work.", exVi: "Làm ơn đừng làm ồn quá. Tôi đang cố gắng làm việc.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "get hungry", pos: "phrase", vi: "bắt đầu thấy đói", note: "", exEn: "I need to eat something soon. I'm getting hungry.", exVi: "Tôi cần ăn gì đó sớm. Tôi đang thấy đói rồi.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "lie", pos: "v", vi: "nói dối", note: "Thì tiếp diễn viết là 'lying'", exEn: "It isn't true what they say. They're lying.", exVi: "Điều họ nói không đúng đâu. Họ đang nói dối đấy.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "in a hurry", pos: "phrase", vi: "vội vàng", note: "", exEn: "We're not in a hurry. Why are you walking so fast?", exVi: "Chúng ta đâu có vội. Sao bạn đi nhanh thế?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "have an argument", pos: "phrase", vi: "cãi nhau, tranh cãi", note: "", exEn: "Paul and Sarah have had an argument.", exVi: "Paul và Sarah vừa mới cãi nhau.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "take the day off", pos: "phrase", vi: "xin nghỉ một ngày", note: "", exEn: "Tim isn't working today. He's taken the day off.", exVi: "Hôm nay Tim không làm việc. Anh ấy đã xin nghỉ.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "look for", pos: "phrase", vi: "tìm kiếm", note: "", exEn: "I'm looking for Sophie. Do you know where she is?", exVi: "Tôi đang tìm Sophie. Bạn biết cô ấy ở đâu không?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "get worse", pos: "phrase", vi: "trở nên tệ hơn", note: "", exEn: "The situation is already very bad and now it is getting worse.", exVi: "Tình hình đã rất tệ rồi và giờ còn tệ hơn nữa.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "get bored with", pos: "phrase", vi: "bắt đầu chán với", note: "", exEn: "Dan is starting to get bored with his job.", exVi: "Dan đang bắt đầu chán công việc của mình.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "recently", pos: "adv", vi: "gần đây", note: "", exEn: "Andrew started evening classes recently.", exVi: "Gần đây Andrew bắt đầu đi học lớp buổi tối.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "on holiday", pos: "phrase", vi: "đang đi nghỉ mát", note: "", exEn: "Kate is on holiday with friends.", exVi: "Kate đang đi nghỉ mát với bạn bè.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "washing machine", pos: "n", vi: "máy giặt", note: "", exEn: "The washing machine has been repaired.", exVi: "Máy giặt đã được sửa rồi.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "leave soon", pos: "phrase", vi: "rời đi sớm", note: "", exEn: "We need to leave soon.", exVi: "Chúng ta cần rời đi sớm.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "right now", pos: "phrase", vi: "ngay bây giờ", note: "", exEn: "I don't have anywhere to live right now.", exVi: "Ngay bây giờ tôi không có chỗ nào để ở.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "start to rain", pos: "phrase", vi: "bắt đầu mưa", note: "", exEn: "It's starting to rain. We're going to get wet.", exVi: "Trời đang bắt đầu mưa. Chúng ta sẽ bị ướt mất.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "try to sell", pos: "phrase", vi: "cố gắng bán", note: "", exEn: "They're trying to sell their car.", exVi: "Họ đang cố gắng bán chiếc xe của mình.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "get late", pos: "phrase", vi: "trở nên muộn", note: "", exEn: "Let's go home, it's getting late.", exVi: "Về nhà thôi, trời đang muộn rồi.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "stay with friends", pos: "phrase", vi: "ở nhờ nhà bạn", note: "", exEn: "I'm staying with friends for a few days.", exVi: "Tôi đang ở nhờ nhà bạn vài ngày.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "lose money", pos: "phrase", vi: "mất tiền, thua lỗ", note: "", exEn: "The company is losing money this year.", exVi: "Công ty đang bị thua lỗ trong năm nay.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "What's the matter?", pos: "phrase", vi: "Có chuyện gì vậy?", note: "", exEn: "What's the matter? Why are you crying?", exVi: "Có chuyện gì vậy? Sao bạn lại khóc?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "cry", pos: "v", vi: "khóc", note: "", exEn: "Why are you crying?", exVi: "Tại sao bạn lại khóc?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "for ages", pos: "phrase", vi: "lâu rồi, một thời gian dài", note: "", exEn: "I haven't seen you for ages.", exVi: "Lâu rồi tôi không gặp bạn.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "these days", pos: "phrase", vi: "dạo này, những ngày gần đây", note: "", exEn: "What are you doing these days?", exVi: "Dạo này bạn đang làm gì?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "study", pos: "v", vi: "học", note: "", exEn: "Amy is a student. What is she studying?", exVi: "Amy là sinh viên. Cô ấy đang học gì?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "enjoy", pos: "v", vi: "thích, tận hưởng", note: "", exEn: "I heard you started a new job. Are you enjoying it?", exVi: "Tôi nghe nói bạn bắt đầu công việc mới. Bạn có thích nó không?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "walk so fast", pos: "phrase", vi: "đi bộ quá nhanh", note: "", exEn: "We're not in a hurry. Why are you walking so fast?", exVi: "Chúng ta đâu có vội. Sao bạn đi bộ nhanh thế?", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "not ... any more", pos: "phrase", vi: "không ... nữa", note: "", exEn: "It isn't raining any more.", exVi: "Trời không còn mưa nữa.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "turn off the radio", pos: "phrase", vi: "tắt đài/radio", note: "", exEn: "You can turn off the radio. I'm not listening to it.", exVi: "Bạn có thể tắt đài đi. Tôi không đang nghe nó đâu.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "listen to", pos: "phrase", vi: "lắng nghe", note: "", exEn: "I'm listening to some relaxing music.", exVi: "Tôi đang lắng nghe một ít nhạc thư giãn.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "have a great time", pos: "phrase", vi: "có khoảng thời gian tuyệt vời", note: "", exEn: "She is having a great time on holiday.", exVi: "Cô ấy đang có khoảng thời gian tuyệt vời trong kỳ nghỉ.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "come back", pos: "phrase", vi: "quay trở lại", note: "", exEn: "She doesn't want to come back yet.", exVi: "Cô ấy vẫn chưa muốn quay trở lại.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "evening classes", pos: "phrase", vi: "lớp học buổi tối", note: "", exEn: "Andrew started evening classes recently.", exVi: "Gần đây Andrew đã bắt đầu đi học lớp buổi tối.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "to one another", pos: "phrase", vi: "với nhau", note: "", exEn: "They aren't speaking to one another.", exVi: "Họ không nói chuyện với nhau nữa.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "be repaired", pos: "phrase", vi: "được sửa chữa", note: "", exEn: "The washing machine has been repaired.", exVi: "Máy giặt đã được sửa chữa xong.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "build", pos: "v", vi: "xây dựng", note: "", exEn: "They are building a new hospital.", exVi: "Họ đang xây dựng một bệnh viện mới.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "finish", pos: "v", vi: "hoàn thành", note: "", exEn: "It will be finished next year.", exVi: "Nó sẽ được hoàn thành vào năm tới.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "course", pos: "n", vi: "khóa học", note: "", exEn: "Ben is not enjoying his course.", exVi: "Ben đang không thích khóa học của mình.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "change", pos: "v", vi: "thay đổi", note: "", exEn: "The weather is changing quickly.", exVi: "Thời tiết đang thay đổi rất nhanh.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },
  { en: "cloud", pos: "n", vi: "đám mây", note: "", exEn: "Look at those clouds. I think it's going to rain.", exVi: "Nhìn những đám mây kia kìa. Tôi nghĩ trời sắp mưa rồi.", deck: "unit1", unit: "unit1", deckName: "Unit 1" },

  // Unit 2 (2.1 - 2.3)
  { en: "cause", pos: "v", vi: "gây ra, là nguyên nhân", note: "", exEn: "Bad driving causes many accidents.", exVi: "Lái xe ẩu gây ra nhiều vụ tai nạn.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "close", pos: "v", vi: "đóng cửa", note: "", exEn: "The museum closes at 4 o'clock on Sundays.", exVi: "Bảo tàng đóng cửa lúc 4 giờ vào các ngày Chủ nhật.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "connect", pos: "v", vi: "kết nối", note: "", exEn: "The Panama Canal connects the Atlantic and Pacific oceans.", exVi: "Kênh đào Panama kết nối Đại Tây Dương và Thái Bình Dương.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "go", pos: "v", vi: "đi", note: "", exEn: "Ben and Jack go to the same school.", exVi: "Ben và Jack học cùng trường.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "live", pos: "v", vi: "sống, ở", note: "", exEn: "My parents live in a very small flat.", exVi: "Bố mẹ tôi sống trong một căn hộ rất nhỏ.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "speak", pos: "v", vi: "nói", note: "", exEn: "Tanya speaks German very well.", exVi: "Tanya nói tiếng Đức rất giỏi.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "take", pos: "v", vi: "cầm, lấy, mang theo; mất (thời gian); đi bằng (phương tiện), uống (thuốc), chụp (ảnh), tham gia", note: "", exEn: "I usually take the bus to school.", exVi: "Tôi thường đi xe buýt đến trường.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "well", pos: "adv/adj", vi: "tốt, giỏi, khỏe mạnh", note: "", exEn: "She plays the piano very well.", exVi: "Cô ấy chơi đàn piano rất hay.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "same school", pos: "phrase", vi: "cùng trường", note: "", exEn: "My brother and I go to the same school.", exVi: "Anh trai tôi và tôi học cùng trường.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "go to school", pos: "phrase", vi: "đi học", note: "", exEn: "I go to school by bus every morning.", exVi: "Tôi đi học bằng xe buýt mỗi sáng.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "bad driving", pos: "phrase", vi: "lái xe ẩu", note: "", exEn: "Bad driving is dangerous for everyone.", exVi: "Lái xe ẩu rất nguy hiểm cho mọi người.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "accident", pos: "n", vi: "tai nạn", note: "", exEn: "There was a small accident on the road.", exVi: "Đã có một vụ tai nạn nhỏ trên đường.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "museum", pos: "n", vi: "bảo tàng", note: "", exEn: "We visited a history museum yesterday.", exVi: "Hôm qua chúng tôi đã đến thăm một bảo tàng lịch sử.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "flat", pos: "n", vi: "căn hộ", note: "", exEn: "They live in a cozy flat downtown.", exVi: "Họ sống trong một căn hộ ấm cúng ở trung tâm.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "take place", pos: "phrase", vi: "diễn ra", note: "", exEn: "The Olympic Games take place every four years.", exVi: "Thế vận hội Olympic diễn ra 4 năm một lần.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "every", pos: "det", vi: "mỗi, mọi", note: "", exEn: "I drink water every morning.", exVi: "Tôi uống nước mỗi buổi sáng.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "every four years", pos: "phrase", vi: "mỗi 4 năm", note: "", exEn: "The World Cup happens every four years.", exVi: "World Cup diễn ra mỗi 4 năm một lần.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "canal", pos: "n", vi: "kênh đào", note: "", exEn: "Boats travel slowly through the canal.", exVi: "Thuyền di chuyển chậm rãi qua kênh đào.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "ocean", pos: "n", vi: "đại dương", note: "", exEn: "The Pacific is the largest ocean on Earth.", exVi: "Thái Bình Dương là đại dương lớn nhất trên Trái Đất.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "very often", pos: "phrase", vi: "rất thường xuyên", note: "", exEn: "Julia doesn't drink tea very often.", exVi: "Julia không uống trà thường xuyên lắm.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "what time", pos: "phrase", vi: "mấy giờ", note: "", exEn: "What time do the banks close here?", exVi: "Ở đây mấy giờ ngân hàng đóng cửa?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "come from", pos: "phrase", vi: "đến từ", note: "", exEn: "Where does Maria come from?", exVi: "Maria đến từ đâu?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "electrician", pos: "n", vi: "thợ điện", note: "", exEn: "What do you do? I'm an electrician.", exVi: "Bạn làm nghề gì? Tôi là thợ điện.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "look at something", pos: "phrase", vi: "nhìn vào cái gì", note: "", exEn: "Look at this sentence. What does it mean?", exVi: "Hãy nhìn vào câu này. Nó có nghĩa là gì?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "sentence", pos: "n", vi: "câu văn", note: "", exEn: "Please write a short sentence in English.", exVi: "Hãy viết một câu ngắn bằng tiếng Anh.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "word", pos: "n", vi: "từ vựng", note: "", exEn: "What does this word mean?", exVi: "Từ này có nghĩa là gì?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "mean", pos: "v", vi: "có nghĩa là", note: "", exEn: "What does 'fit' mean?", exVi: "Từ 'fit' có nghĩa là gì?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "fit", pos: "adj", vi: "khỏe mạnh, cân đối", note: "", exEn: "David isn't very fit. He does not do any sport.", exVi: "David không được khỏe lắm. Anh ấy không chơi môn thể thao nào.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "sport", pos: "n", vi: "thể thao", note: "", exEn: "Swimming is my favorite sport.", exVi: "Bơi lội là môn thể thao yêu thích của tôi.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "It takes + (someone) + thời gian + to V", pos: "structure", vi: "Ai đó mất bao nhiêu thời gian để làm gì", note: "", exEn: "It takes me an hour to get to work in the morning.", exVi: "Tôi mất một giờ để đi làm vào buổi sáng.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "believe", pos: "v", vi: "tin tưởng", note: "", exEn: "I believe you are telling the truth.", exVi: "Tôi tin là bạn đang nói sự thật.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "eat", pos: "v", vi: "ăn", note: "", exEn: "We usually eat dinner at 7 p.m.", exVi: "Chúng tôi thường ăn tối lúc 7 giờ.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "flow", pos: "v", vi: "chảy, lưu thông", note: "", exEn: "The River Amazon flows into the Atlantic Ocean.", exVi: "Sông Amazon chảy ra Đại Tây Dương.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "grow", pos: "v", vi: "lớn lên, phát triển, trồng", note: "", exEn: "Rice doesn't grow in cold climates.", exVi: "Lúa không phát triển ở vùng khí hậu lạnh.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "make", pos: "v", vi: "làm, tạo ra", note: "", exEn: "Bees make honey.", exVi: "Những con ong tạo ra mật ong.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "rise", pos: "v", vi: "mọc lên, dâng lên", note: "", exEn: "The sun rises in the east.", exVi: "Mặt trời mọc ở hướng đông.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "tell", pos: "v", vi: "kể cho, nói với", note: "", exEn: "Liars are people who do not tell the truth.", exVi: "Những kẻ nói dối là người không nói sự thật.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "translate", pos: "v", vi: "dịch ngôn ngữ", note: "", exEn: "An interpreter translates from one language into another.", exVi: "Người phiên dịch dịch từ ngôn ngữ này sang ngôn ngữ khác.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },

  // Unit 2 (2.3 ví dụ - 2.5)
  { en: "go round something", pos: "phrase", vi: "quay quanh cái gì", note: "", exEn: "The Earth goes round the sun.", exVi: "Trái Đất quay quanh mặt trời.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "climate", pos: "n", vi: "khí hậu", note: "", exEn: "Vietnam has a tropical climate.", exVi: "Việt Nam có khí hậu nhiệt đới.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "east", pos: "n", vi: "hướng đông", note: "", exEn: "The wind is blowing from the east.", exVi: "Gió đang thổi từ hướng đông.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "honey", pos: "n", vi: "mật ong", note: "", exEn: "I like tea with a little honey.", exVi: "Tôi thích uống trà với một chút mật ong.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "vegetarian", pos: "n", vi: "người ăn chay", note: "", exEn: "Vegetarians do not eat meat.", exVi: "Người ăn chay không ăn thịt.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "meat", pos: "n", vi: "thịt", note: "", exEn: "She doesn't eat meat or fish.", exVi: "Cô ấy không ăn thịt hay cá.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "atheist", pos: "n", vi: "người vô thần", note: "", exEn: "An atheist doesn't believe in God.", exVi: "Người vô thần không tin vào thần linh.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "believe in God", pos: "phrase", vi: "tin vào thần linh", note: "", exEn: "Many people around the world believe in God.", exVi: "Nhiều người trên thế giới tin vào thần linh.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "interpreter", pos: "n", vi: "người phiên dịch", note: "", exEn: "She works as a French interpreter.", exVi: "Cô ấy làm việc như một người phiên dịch tiếng Pháp.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "from one language into another", pos: "phrase", vi: "từ ngôn ngữ này sang ngôn ngữ khác", note: "", exEn: "An interpreter translates from one language into another.", exVi: "Người phiên dịch dịch từ ngôn ngữ này sang ngôn ngữ khác.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "liar", pos: "n", vi: "kẻ nói dối", note: "", exEn: "Don't trust him, he is a liar.", exVi: "Đừng tin anh ta, anh ta là kẻ nói dối.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "tell the truth", pos: "phrase", vi: "nói sự thật", note: "", exEn: "Always try to tell the truth.", exVi: "Hãy luôn cố gắng nói sự thật.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "river", pos: "n", vi: "con sông", note: "", exEn: "We walked along the river in the evening.", exVi: "Chúng tôi đi dạo dọc bờ sông vào buổi tối.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "how often", pos: "phrase", vi: "bao lâu một lần", note: "", exEn: "How often do you play tennis?", exVi: "Bạn chơi quần vợt bao lâu một lần?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "perhaps", pos: "adv", vi: "có lẽ", note: "", exEn: "Perhaps Lisa's sister plays tennis too.", exVi: "Có lẽ chị của Lisa cũng chơi quần vợt.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "how long", pos: "phrase", vi: "bao lâu", note: "", exEn: "How long does it take to get to work?", exVi: "Mất bao lâu để đi đến chỗ làm?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "a lot", pos: "phrase", vi: "nhiều", note: "", exEn: "Thank you very much! I learned a lot today.", exVi: "Cảm ơn bạn rất nhiều! Hôm nay tôi đã học được rất nhiều.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "not sure", pos: "phrase", vi: "không chắc chắn", note: "", exEn: "I'm not sure where she lives.", exVi: "Tôi không chắc cô ấy sống ở đâu.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "grandparents", pos: "n", vi: "ông bà", note: "", exEn: "Where do your grandparents live?", exVi: "Ông bà của bạn sống ở đâu?", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I agree", pos: "phrase", vi: "tôi đồng ý", note: "", exEn: "I think you're right. I agree with you.", exVi: "Tôi nghĩ bạn đúng. Tôi đồng ý với bạn.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I apologise", pos: "phrase", vi: "tôi xin lỗi", note: "", exEn: "I apologise for what I said.", exVi: "Tôi xin lỗi vì những gì tôi đã nói.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I insist", pos: "phrase", vi: "tôi nài nỉ / khăng khăng", note: "", exEn: "You must let me pay for the meal. I insist.", exVi: "Bạn phải để tôi trả tiền bữa ăn. Tôi nài nỉ đấy.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I promise", pos: "phrase", vi: "tôi hứa", note: "", exEn: "I won't tell anybody what you said. I promise.", exVi: "Tôi sẽ không kể với ai điều bạn nói. Tôi hứa đấy.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I recommend", pos: "phrase", vi: "tôi gợi ý / giới thiệu", note: "", exEn: "The new restaurant is very good. I recommend it.", exVi: "Nhà hàng mới rất ngon. Tôi giới thiệu nó cho bạn.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "I suggest", pos: "phrase", vi: "tôi đề xuất", note: "", exEn: "I suggest you try calling him tomorrow.", exVi: "Tôi đề xuất bạn thử gọi cho anh ấy vào ngày mai.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "in the office", pos: "phrase", vi: "ở văn phòng", note: "", exEn: "Mr Evans is not in the office today.", exVi: "Ông Evans hôm nay không có ở văn phòng.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "try calling", pos: "phrase", vi: "thử gọi", note: "", exEn: "He's busy right now, so try calling later.", exVi: "Anh ấy đang bận lúc này, vậy hãy thử gọi lại sau nhé.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "meal", pos: "n", vi: "bữa ăn", note: "", exEn: "Breakfast is the most important meal of the day.", exVi: "Bữa sáng là bữa ăn quan trọng nhất trong ngày.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "pay for", pos: "phrase", vi: "thanh toán, trả tiền cho", note: "", exEn: "Let me pay for the coffee today.", exVi: "Hôm nay để tôi trả tiền cà phê nhé.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "shouldn't have said", pos: "phrase", vi: "không nên nói (trong quá khứ)", note: "", exEn: "I apologise for what I said. I shouldn't have said it.", exVi: "Tôi xin lỗi vì những gì tôi đã nói. Tôi không nên nói điều đó.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "restaurant", pos: "n", vi: "nhà hàng", note: "", exEn: "The new restaurant in Baker Street is very good.", exVi: "Nhà hàng mới ở đường Baker rất ngon.", deck: "unit2", unit: "unit2", deckName: "Unit 2" },
  { en: "absolutely", pos: "adv", vi: "hoàn toàn", note: "", exEn: "I think you're absolutely right.", exVi: "Tôi nghĩ bạn hoàn toàn đúng.", deck: "unit2", unit: "unit2", deckName: "Unit 2" }
];

// ==================== BILINGUAL STORIES DATA ====================
const STORIES_DATA = {
  unit1: {
    title: "A Busy Afternoon",
    highlights: [
      "cross", "crossing", "hide", "hiding", "scratch", "scratching",
      "take a picture", "taking a picture", "tie", "tying", "wave", "waving",
      "make so much noise", "get hungry", "getting hungry", "in a hurry",
      "look for", "looking for", "recently", "on holiday"
    ],
    paragraphs: [
      {
        en: "It is a sunny Saturday afternoon. Mia is taking a picture of the flowers in the park when she sees a little boy tying his shoelace. Nearby, some people are crossing the road in a hurry.",
        vi: "Đó là một buổi chiều thứ Bảy đầy nắng. Mia đang chụp ảnh những bông hoa trong công viên thì thấy một cậu bé đang buộc dây giày. Gần đó, một vài người đang vội vàng băng qua đường."
      },
      {
        en: "Suddenly, Mia hears someone laughing and waving from the bench. It is her friend Leo! He says, \"I am looking for my dog. I think he is hiding behind a tree because the kids are making so much noise.\"",
        vi: "Đột nhiên, Mia nghe thấy tiếng ai đó cười và vẫy tay từ băng ghế. Đó là cậu bạn Leo của cô! Cậu ấy nói: \"Mình đang tìm chú chó của mình. Mình nghĩ nó đang trốn sau cái cây vì lũ trẻ làm ồn quá.\""
      },
      {
        en: "Leo is scratching his head when the dog finally runs out. \"Let's go eat something, I am getting hungry,\" Mia laughs. \"I heard you went on holiday recently. Tell me everything!\"",
        vi: "Leo đang gãi đầu thì chú chó cuối cùng cũng chạy ra. \"Đi ăn gì đó thôi, mình bắt đầu thấy đói rồi,\" Mia cười. \"Mình nghe nói gần đây cậu mới đi nghỉ mát về. Kể cho mình nghe hết đi!\""
      }
    ]
  },
  unit2: {
    title: "Curious Friends",
    highlights: [
      "electrician", "flat", "fit", "every", "rises", "restaurant",
      "interpreter", "translates", "recommend", "honey", "vegetarian",
      "eats", "meat", "climate", "grow"
    ],
    paragraphs: [
      {
        en: "David works as an electrician and lives in a small flat near the city center. He tries to stay fit by running every morning before the sun rises.",
        vi: "David làm nghề thợ điện và sống trong một căn hộ nhỏ gần trung tâm thành phố. Anh ấy cố gắng giữ dáng khỏe mạnh bằng cách chạy bộ mỗi sáng trước khi mặt trời mọc."
      },
      {
        en: "One evening, David meets his friend Anna at a cozy new restaurant. Anna is an interpreter who translates from English into Vietnamese at international meetings. \"I recommend the fresh tea with honey,\" she smiles.",
        vi: "Một buổi tối, David gặp cô bạn Anna tại một nhà hàng mới ấm cúng. Anna là một người phiên dịch, chuyên dịch từ tiếng Anh sang tiếng Việt tại các hội nghị quốc tế. \"Mình gợi ý món trà tươi với mật ong đấy,\" cô ấy mỉm cười."
      },
      {
        en: "Anna is a vegetarian, so she never eats meat. As they chat about travel, they talk about how warm the climate is this year and how quickly flowers grow around the park.",
        vi: "Anna là một người ăn chay, vì vậy cô ấy không bao giờ ăn thịt. Khi trò chuyện về du lịch, họ nhắc đến việc khí hậu năm nay ấm áp thế nào và hoa lá quanh công viên phát triển nhanh ra sao."
      }
    ]
  }
};
