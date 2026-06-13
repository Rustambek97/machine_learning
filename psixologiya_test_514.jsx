import React, { useState } from "react";

const quizText = `1
Supervised Learning yordamida qanday muammolar hal qilinadi?
Regressiya va klassifikatsiya
Faqat klasterlash
Ma'lumotlarni saralash
Faqat o'lchovni kamaytirish

2
Machine Learning bu klassik dasturlash yordamida sun'iy intellekt yaratishdir. Bu jumla...?
Noto'g'ri
To'g'ri
Faqat Python uchun to'g'ri
Faqat Deep Learningda to'g'ri

3
Supervised va Unsupervised Learning jamlanmasi nima deb ataladi?
Semi-supervised Learning
Reinforcement Learning
Deep Learning
Transfer Learning

4
Unsupervised Learning yordamida qaysi muammo hal qilinadi?
Klasterlash (Clustering)
Regressiya
Klassifikatsiya
Bashorat qilish

5
Datasetni o'qitishdan avval qanday qismlarga ajratish tavsiya etiladi?
Train va Test
Faqat Train
Faqat Test
Fayl va Papka

6
Model o'qitishda yaxshi natija berib, testda past natija ko'rsatishi nima?
Overfitting
Underfitting
Normal fitting
Data Cleaning

7
Simple Linear Regression formulasini ko'rsating.
y = wx + b
y = ax^2 + bx + c
y = 1 / (1 + e^-x)
y = log(x)

8
Klassifikatsiya masalasining asosiy maqsadi nima?
Ma'lumotni kategorial sinflarga ajratish
Uzluksiz sonli qiymatni topish
Ma'lumotlarni guruhlash
Xatolikni oshirish

9
Regressiya masalasining asosiy maqsadi nima?
Uzluksiz sonli qiymatni bashorat qilish
Ob'ektlarni guruhlash
Ma'lumotlarni tozalash
Rasmlarni aniqlash

10
Logistik regressiya qaysi masala turiga kiradi?
Klassifikatsiya
Regressiya
Klasterlash
O'lchovni kamaytirish

11
Sun'iy neyron tarmoq formulasida 'w' nimani anglatadi?
Weight (Og'irlik)
Window
Width
Work

12
Sun'iy neyron tarmoq formulasida 'b' nimani anglatadi?
Bias (Siljish)
Binary
Base
Bottom

13
Sun'iy neyron tarmoq formulasida 'f' nimani anglatadi?
Activation function
Final result
Frequency
Feature

14
Qaysi biri aktivatsiya funksiyasi hisoblanadi?
Sigmoid
RMSE
MAE
R-squared

15
GPU va CPU ning asosiy farqi nimada?
GPU parallel hisoblashga ixtisoslashgan
CPU grafiklar bilan ishlaydi
GPU faqat xotira uchun
Farqi yo'q

16
K-means algoritmi qaysi turga kiradi?
Unsupervised Learning
Supervised Learning
Reinforcement Learning
Deep Learning

17
MSE (Mean Squared Error) nima uchun ishlatiladi?
Xatolikni hisoblash uchun
Ma'lumotni yuklash uchun
Grafik chizish uchun
Modelni saqlash uchun

18
Pandas kutubxonasida jadval ma'lumotlari nima deb ataladi?
DataFrame
Array
List
Dictionary

19
Ierarxik klasterlash natijasi qanday grafikda ko'rsatiladi?
Dendrogramma
Gistogramma
Scatter plot
Box plot

20
Rasmlarni aniqlashda asosan qaysi tarmoq ishlatiladi?
CNN (Convolutional Neural Networks)
Linear Regression
K-means
Naive Bayes

21
Model juda sodda bo'lib, qonuniyatlarni topa olmasa bu nima?
Underfitting
Overfitting
High Variance
Deep Learning

22
Ma'lumotlarni [0, 1] oralig'iga keltirish nima deyiladi?
Normalizatsiya
Standartizatsiya
Klasterlash
Regressiya

23
Decision Tree algoritmi qanday tuzilishga ega?
Daraxtsimon
Chiziqli
Doirasimon
Spiral

24
Random Forest algoritmi nima?
Ko'plab qaror daraxtlari jamlanmasi
Bitta chiziqli regressiya
Klasterlash turi
Neyron tarmog'i

25
Ma'lumotlar to'plamidagi shovqinli yoki noto'g'ri qiymatlar nima?
Outliers
Features
Labels
Weights

26
Matplotlib kutubxonasi nima uchun kerak?
Vizuallizatsiya (grafiklar)
Ma'lumotni tozalash
Modelni o'qitish
Serverga yuklash

27
Scikit-learn kutubxonasi nima uchun xizmat qiladi?
ML algoritmlari uchun
Faqat Deep Learning uchun
Web yaratish uchun
O'yin yaratish uchun

28
Gradient Descent algoritmining maqsadi nima?
Loss funksiyasini minimallashtirish
Ma'lumotni ko'paytirish
Grafikni chiroyli qilish
Modelni o'chirish

29
ReLU aktivatsiya funksiyasi qanday ishlaydi?
Manfiy qiymatlarni 0 ga tenglaydi
Hammasini 1 ga tenglaydi
Qiymatni [0, 1] ga siqadi
Qiymatni [-1, 1] ga siqadi

30
Sun'iy intellektning asosi nima?
Ma'lumotlardan o'rganish va qaror qabul qilish
Faqat tez hisoblash
Insonni nusxalash
Faqat matematika

31
KNN (K-Nearest Neighbors) algoritmi nimaga asoslanadi?
Masofaga (Yaqin qo'shnilarga)
Ehtimollikka
Daraxtga
Chiziqqa

32
SVM (Support Vector Machine) maqsadi nima?
Optimal ajratuvchi chegarani topish
O'rtacha qiymatni topish
Ma'lumotni guruhlash
Rasm chizish

33
Kaggle platformasi nima uchun ishlatiladi?
Data Science tanlovlari va ma'lumotlar uchun
Video ko'rish uchun
Musiqa eshitish uchun
Kod yozishni o'rganish uchun

34
Deep Learning ML ning bir qismimi?
Ha
Yo'q
Faqat robototexnikada
Faqat matematikada

35
Epoch (Davr) nima?
Butun datasetning modeldan bir marta o'tishi
Bitta rasm
Modelning xatoligi
Ma'lumotlar soni

36
Batch size nima?
Bir vaqtning o'zida o'qitiladigan namunalar soni
Modelning og'irligi
Xotira hajmi
Datasetning nomi

37
Learning rate (O'rganish tezligi) nima?
Qadam kattaligi (Gradient Descentda)
Modelning ishlash vaqti
Kompyuterning tezligi
Internet tezligi

38
Reinforcement Learning asosi nima?
Rag'batlantirish va jazolash (Agent)
Faqat labelar
Klasterlar
Klassik formulalar

39
NLP (Natural Language Processing) nima?
Matnlarni qayta ishlash
Rasmlarni aniqlash
Ovozni kuchaytirish
Robotlarni boshqarish

40
Bir nechta modellarni birlashtirib natija olish nima?
Ensemble Learning
Single Learning
Fast Learning
Auto ML

41
ResNet-34 nima?
34 qatlamli chuqur qoldiq neyron tarmog'i
Matnli chatbot turi
Klasterlash algoritmi
Regressiya kutubxonasi

42
FastAI nima?
PyTorch asosida qurilgan yuqori darajali ML kutubxonasi
Ma'lumotlar bazasi nomi
Faqat rasm tahrirlovchi dastur
Antivirus dasturi

43
Gradient pasayishi (Gradient Descent) nima uchun xizmat qiladi?
Model xatoligini minimallashtiruvchi parametrlarni topish
Ma'lumotlarni o'chirish
Tasvirlarni filtrlash
RAMni tozalash

44
"Loss function" (Yo'qotish funksiyasi) ning vazifasi nima?
Bashorat va haqiqiy qiymat orasidagi farqni o'lchash
Modelni tezroq ishlatish
Ma'lumotlarni guruhlash
Xotirani tejash

45
Train set va Test set nisbati odatda qanday bo'ladi?
80/20 yoki 70/30
50/50
Oct-90
100/0

46
Underfitting muammosini qanday hal qilish mumkin?
Modelning murakkabligini oshirish
Ma'lumotlarni kamaytirish
Modelni soddalashtirish
O'qitishni to'xtatish

47
Overfitting muammosini qanday hal qilish mumkin?
Ma'lumotlar sonini oshirish yoki "Regularization"
Modelni yanada murakkablashtirish
Test setni olib tashlash
Hech qanday chora yo'q

48
Sigmoid funksiyasining qiymatlar sohasi qaysi?
[0, 1]
[-1, 1]
[-infinity, +infinity]
[0, 100]

49
Tanh (Giperbolik tangens) funksiyasining qiymatlar sohasi?
[-1, 1]
[0, 1]
[0, 10]
[-10, 10]

50
Backpropagation (Teskari tarqalish) algoritmi maqsadi?
Xatolikni orqaga qaytarib, og'irliklarni (weights) yangilash
Ma'lumotlarni chop etish
Yangi neyron qo'shish
Modelni o'chirish

51
CNN (Convolutional Neural Network) asosan nima uchun ishlatiladi?
Kompyuter ko'rishi (tasvirlar bilan ishlash)
Matnli tarjima
Ovozli xabarlar
Klasterlash

52
RNN (Recurrent Neural Network) asosan nima uchun ishlatiladi?
Ketma-ket ma'lumotlar (vaqtli qatorlar, matn)
Faqat suratlar
Jadval ma'lumotlari
Hech qaysi

53
Dropout texnikasi nima uchun kerak?
Overfittingni kamaytirish uchun neyronlarni vaqtincha o'chirish
Modelni tezroq o'qitish
Yangi ma'lumot qo'shish
Xotirani oshirish

54
Bir xonali uyning narxini aniqlash qaysi turga kiradi?
Regressiya
Klassifikatsiya
Klasterlash
Assotsiatsiya

55
Mijozlarni qiziqishiga qarab guruhlash nima deyiladi?
Klasterlash
Regressiya
Bashorat
Tozalash

56
Scikit-learn kutubxonasida chiziqli regressiya qanday chaqiriladi?
LinearRegression()
Logit()
KMeans()
SGDClassifier()

57
Ma'lumotlarni tayyorlashda "Label Encoding" nima?
Matnli toifalarni sonli ko'rinishga o'tkazish
Rasmlarni qirqish
Ustunlarni o'chirish
Faylni nomlash

58
"Cross-validation" nima uchun kerak?
Modelning barqarorligini va aniqligini tekshirish
Ma'lumotni ko'paytirish
Internetdan yuklash
Algoritmni o'chirish

59
R2 score (Determinatsiya koeffitsienti) nimani o'lchaydi?
Regressiya modelining qanchalik aniqligini
Klasterlar sonini
O'qitish tezligini
Ma'lumot hajmini

60
Confusion Matrix (Adashish matritsasi) nima uchun kerak?
Klassifikatsiya sifati (Precision, Recall) ni baholash
Xotira hajmini ko'rish
Ranglarni ajratish
Ustunlarni qo'shish

61
"Validation set" nima?
Model parametrlarini sozlash (fine-tuning) uchun ishlatiladigan qism
Yakuniy test qismi
Faqat o'qitish qismi
Tashqi ma'lumotlar

62
Feature Engineering nima?
Mavjud ma'lumotlardan foydaliroq ustunlar yaratish
Kompyuter detallarini almashtirish
Kodni xatolardan tozalash
Modelni sotish

63
Python'da qaysi funksiya datasetning birinchi 5 qatorini ko'rsatadi?
.head()
.tail()
.show()
.print()

64
"Correlation" (Korrelyatsiya) nimani anglatadi?
Ikki o'zgaruvchi orasidagi bog'liqlik darajasi
Ma'lumotning xatoligi
Modelning narxi
Ranglar farqi

65
One-Hot Encoding nima?
Kategoriyalarni 0 va 1 lardan iborat ustunlarga ajratish
Sonlarni yaxlitlash
Rasmni o'zgartirish
Ma'lumotni arxivlash

66
"Learning Rate" juda katta bo'lsa nima sodir bo'ladi?
Model xatoligi minimal nuqtadan sakrab o'tib ketishi mumkin
Model tezroq o'rganadi
Model hech narsani o'rganmaydi
Hech narsa bo'lmaydi

67
Unsupervised learningda eng mashhur algoritm qaysi?
K-means
Linear Regression
Logistic Regression
SVM

68
Data Imputation nima?
Yetishmayotgan (NaN) qiymatlarni to'ldirish
Ma'lumotni o'chirish
Rasmni siqish
Kodni shifrlash

69
"Hyperparameter" nima?
Model o'qitilishidan oldin qo'lda o'rnatiladigan sozlamalar
Modelning og'irliklari
Kiruvchi ma'lumotlar
Natija qiymatlari

70
Elbow Method (Tirsak usuli) nima uchun ishlatiladi?
Optimal klasterlar sonini topish uchun
Chiziqni chizish uchun
Xatolikni kvadratga ko'tarish
Ma'lumotni qirqish

71
"Bias-Variance Tradeoff" nima?
Model soddaligi va murakkabligi orasidagi muvozanat
Kompyuterning narxi
Internet tezligi
Foydalanuvchi interfeysi

72
Random Forest'da "n_estimators" parametri nimani bildiradi?
Daraxtlar sonini
Ma'lumotlar sonini
Xatolik darajasini
Qatlamlar sonini

73
SVD (Singular Value Decomposition) nima uchun ishlatiladi?
Ma'lumotlar o'lchamini kamaytirish (PCA kabi)
Klassifikatsiya uchun
Modelni saqlash
Ovozni kuchaytirish

74
"Target variable" (Maqsadli o'zgaruvchi) nima?
Biz bashorat qilmoqchi bo'lgan ustun (y)
Kiruvchi ustunlar (X)
Xatolik qiymati
Modelning nomi

75
"Outlier" (G'ayritabiiy qiymat) qanday aniqlanadi?
Boxplot (qutili diagramma) yordamida
Faqat ko'z bilan
Modelni o'qitish orqali
.sum() funksiyasi bilan

76
Scikit-learn'da KNN klassifikatori qaysi?
KNeighborsClassifier()
KNearest()
KNNReg()
Neighbors()

77
"Euclidean distance" (Evklid masofasi) nima uchun kerak?
Ikki nuqta orasidagi masofani hisoblash (KNN da)
Rangni aniqlash
Matnni tarjima qilish
Modelni o'chirish

78
Data Science va Machine Learning o'rtasidagi farq?
ML - Data Science'ning algoritmlar bilan ishlovchi qismi
Ular butunlay boshqa fanlar
Farqi yo'q
Faqat nomida farq bor

79
"Imbalanced dataset" nima?
Sinfdagi namunalar soni keskin farq qiladigan ma'lumot
Bo'sh ma'lumotlar to'plami
Faqat sonli ma'lumotlar
Juda katta dataset

80
Kaggle'da .csv fayl nima uchun ishlatiladi?
Ma'lumotlarni jadval ko'rinishida saqlash
Kodni yozish
Rasm saqlash
Modelni arxivlash

81
"Precision" metrikasi nimani anglatadi?
Model ijobiy deb topganlarning qanchasi haqiqatda ijobiy
Jami xatoliklar soni
Modelning ishlash tezligi
Ma'lumotlar hajmi

82
"Recall" (Sezgirlik) metrikasi nimani anglatadi?
Haqiqiy ijobiy holatlarning qanchasini model topa oldi
Faqat manfiy xatoliklar
Modelning xotirasi
Grafiklarning aniqligi

83
F1-score nima?
Precision va Recall ning garmonik o'rtachasi
Faqat Precision qiymati
Xatoliklar kvadrati
Modelning qatlamlar soni

84
"Bagging" texnikasi qaysi algoritmda ishlatiladi?
Random Forest
Logistic Regression
K-means
Naive Bayes

85
"Boosting" texnikasining asosiy g'oyasi nima?
Kuchsiz modellarni ketma-ket o'qitib, kuchli model yaratish
Ma'lumotni guruhlash
Ma'lumotni tasodifiy o'chirish
Modelni to'xtatish

86
XGBoost qanday algoritm hisoblanadi?
Gradient Boosting algoritmi
Chiziqli regressiya
Klasterlash turi
Neyron tarmog'i

87
PCA (Principal Component Analysis) nima uchun kerak?
Ma'lumotlar o'lchamini (ustunlarni) kamaytirish
Yangi ma'lumot qo'shish
Xatolikni hisoblash
Modelni arxivlash

88
SVM da "Kernel trick" nima uchun ishlatiladi?
Ma'lumotni yuqori o'lchamli fazoga o'tkazib ajratish
Ma'lumotni o'chirish
Tezlikni oshirish
Rasm rangini o'zgartirish

89
Naive Bayes algoritmi nimaga asoslangan?
Bayes ehtimollik teoremasiga
Masofani o'lchashga
Daraxtlar to'plamiga
Neyronlar bog'lanishiga

90
Matnli ma'lumotlarni ML ga tayyorlashda "Tokenizatsiya" nima?
Matnni so'zlar yoki belgilarga ajratish
Matnni boshqa tilga tarjima qilish
Matnni o'chirib yuborish
Shrifitni o'zgartirish

91
"Stop words" nima?
Tahlil uchun ahamiyatsiz so'zlar (va, bilan, uchun)
Eng muhim so'zlar
Faqat sonlar
Dasturni to'xtatuvchi buyruq

92
TF-IDF nima uchun ishlatiladi?
So'zning matndagi muhimligini baholash
Rasmni siqish uchun
O'lchov birigini o'zgartirish
Modelni o'qitish tezligi

93
"Stemming" va "Lemmatizatsiya" nima?
So'zning o'zagini topish jarayoni
So'zlarni sanash
Matnni shifrlash
Gaplarni birlashtirish

94
"Confusion Matrix"da FP (False Positive) nima?
Model noto'g'ri ravishda "ha" deb javob berishi
Model to'g'ri "yo'q" deyishi
Model to'g'ri "ha" deyishi
Xatolik yo'qligi

95
"Confusion Matrix"da FN (False Negative) nima?
Model noto'g'ri ravishda "yo'q" deb javob berishi
Modelning eng yuqori aniqligi
To'g'ri bashorat
Ma'lumotlar bazasi nomi

96
Clustering (Klasterlash) qaysi turdagi o'qitishga kiradi?
Unsupervised Learning
Supervised Learning
Reinforcement Learning
Deep Learning

97
K-means algoritmida "K" nimani anglatadi?
Klasterlar (guruhlar) sonini
Ma'lumotlar sonini
Iteratsiyalar sonini
Xatolik darajasini

98
"StandardScaler" nima vazifani bajaradi?
Ma'lumotlarni standart normal taqsimotga keltirish
Ma'lumotlarni o'chirish
Ustunlar nomini o'zgartirish
Fayl hajmini kichraytirish

99
"MinMaxScaler" ma'lumotni qaysi oraliqqa keltiradi?
[0, 1]
[-1, 1]
[0, 100]
[-infinity, +infinity]

100
"Grid Search" nima uchun ishlatiladi?
Eng yaxshi giperparametrlarni avtomatik topish
Ma'lumot qidirish uchun
Grafik chizish uchun
Xotirani tozalash

101
"Stochastic Gradient Descent" (SGD) ning afzalligi?
Katta ma'lumotlarda tezroq hisoblash
Juda sekin ishlashi
Faqat kichik ma'lumotda ishlashi
Grafikni chiroyli qilishi

102
ML modelni saqlash uchun qaysi Python kutubxonasi ishlatiladi?
pickle yoki joblib
matplotlib
requests
os

103
"Ensemble learning"ning maqsadi nima?
Bir nechta modelni birlashtirib aniqlikni oshirish
Faqat bitta modeldan foydalanish
Kodni qisqartirish
RAMni tejash

104
"Dummy variables" nima?
Kategoriyalarni 0 va 1 ga o'tkazilgan ustunlar
Keraksiz ma'lumotlar
Test uchun o'ylab topilgan sonlar
Modelning xatolari

105
"Correlation matrix" (Korrelyatsiya matritsasi) nima?
Ustunlar orasidagi bog'liqlikni ko'rsatuvchi jadval
Xatoliklar jadvali
Foydalanuvchilar ro'yxati
Ranglar palitrasi

106
"Dimensionality Reduction"ning asosiy foydasi?
Hisoblash resurslarini tejash va vizuallash
Ma'lumotni ko'paytirish
Modelni murakkablashtirish
Aniqlikni pasaytirish

107
"Bias" (og'ish) yuqori bo'lsa modelda nima kuzatiladi?
Underfitting
Overfitting
Yuqori aniqlik
Hech narsa

108
"Variance" (dispersiya) yuqori bo'lsa modelda nima kuzatiladi?
Overfitting
Underfitting
Normal fitting
Model tez ishlashi

109
"Elastic Net" regressiyasi nima?
L1 va L2 regulyarizatsiyalarining kombinatsiyasi
Faqat chiziqli regressiya
Klasterlash algoritmi
Neyron tarmog'i qatlami

110
"Lasso Regression" (L1) ning o'ziga xosligi?
Ba'zi ahamiyatsiz koeffitsientlarni 0 ga tenglashtiradi
Faqat sonlarni oshiradi
Xatolikni hisoblamaydi
Rasmlar bilan ishlaydi

111
"Ridge Regression" (L2) nima uchun kerak?
Koeffitsientlar o'sishini cheklash (overfittingga qarshi)
Ma'lumotni o'chirish
Grafikni aylantirish
Yangi qatlam qo'shish

112
"Aktivatsiya funksiyasi" neyron tarmoqda nima qiladi?
Chiziqli bo'lmagan qonuniyatlarni kiritadi
Faqat sonlarni ko'paytiradi
Modelni to'xtatadi
Xotirani bo'shatadi

113
"Vanishing Gradient" muammosi nima?
Gradientning o'ta kichrayib ketishi (o'rganish to'xtashi)
Modelning juda tez o'rganishi
Ma'lumotning yo'qolishi
Kompyuterning o'chib qolishi

114
"Exploding Gradient" muammosi nima?
Gradientning o'ta kattalashib, modelni buzishi
Modelning juda sekin ishlashi
Ranglarning aralashib ketishi
Faylning ochilmasligi

115
"Transfer Learning" nima?
Tayyor modelni yangi o'xshash vazifa uchun ishlatish
Ma'lumotni bir kompyuterdan boshqasiga o'tkazish
Algoritmni o'chirish
Yangi til o'rganish

116
ImageNet nima?
Millionlab markirovka qilingan rasmlar bazasi
Microsoft kompaniyasi mahsuloti
Faqat ML kutubxonasi
Qidiruv tizimi

117
"Batch Normalization" nima uchun kerak?
O'qitishni tezlashtirish va barqarorlashtirish
Rasmni qora-oq qilish
Modelni sekinlashtirish
Ma'lumotni yashirish

118
"Softmax" funksiyasi qayerda ishlatiladi?
Ko'p sinfli klassifikatsiyaning oxirgi qatlamida
Regressiya boshida
Klasterlash markazida
Ma'lumotni yuklashda

119
"Cross-entropy loss" nima uchun ishlatiladi?
Klassifikatsiya modellarida xatolikni o'lchash
Uy narxini hisoblash
Masofani topish
Grafik chizish

120
"Data Augmentation" (Ma'lumotlarni boyitish) nima?
Mavjud rasmlarni aylantirish/qirqish orqali ko'paytirish
Internetdan yangi dataset sotib olish
Ma'lumotlarni o'chirib yuborish
Kodni qayta yozish

121
"Supervised Learning"da model nima yordamida o'rganadi?
Belgilangan (Labeled) ma'lumotlar
Faqat tasodifiy sonlar
Hech qanday javoblarsiz
Faqat rasm formatida

122
"K-Nearest Neighbors" (KNN) algoritmi qanday ishlaydi?
Eng yaqin masofadagi qo'shnilarni topish orqali
Faqat chiziqli chiziq chizish orqali
Ehtimollikni ko'paytirish orqali
Ma'lumotni o'chirib yuborish orqali

123
Chiziqli regressiyada "Intercept" (b) nimani anglatadi?
X o'zgaruvchisi 0 bo'lgandagi Y ning qiymati
Chiziqning og'ish burchagi
Xatoliklar yig'indisi
Ma'lumotlar soni

124
"Decision Tree"da eng yuqori tugun nima deb ataladi?
Root node (Ildiz tugun)
Leaf node (Barg tugun)
Branch (Shox)
End node

125
"Random Forest" nega "Random" deb ataladi?
Ma'lumot va ustunlar tasodifiy tanlangani uchun
Natijalar tasodifiy bo'lgani uchun
Kod tasodifiy yozilgani uchun
Algoritm xato ishlagani uchun

126
"Support Vectors" tushunchasi qaysi algoritmga tegishli?
SVM (Support Vector Machine)
K-means
Linear Regression
Naive Bayes

127
"Naive Bayes" algoritmi qanday turdagi klassifikator?
Ehtimollikka asoslangan
Masofaga asoslangan
Daraxtga asoslangan
Klasterga asoslangan

128
Neyron tarmog'ida "Hidden layer" (Yashirin qatlam) vazifasi?
Ma'lumotlardagi murakkab xususiyatlarni aniqlash
Faqat natijani chiqarish
Ma'lumotni saqlash
Internetga ulanish

129
"Fully Connected Layer" (Zich qatlam) nima?
Barcha neyronlar bir-biri bilan bog'langan qatlam
Hech qanday bog'lanishi bo'lmagan qatlam
Faqat kirish qatlami
Faqat bitta neyronli qatlam

130
Deep Learning nima uchun "Deep" (Chuqur) deb ataladi?
Unda yashirin qatlamlar soni ko'p bo'lgani uchun
U juda qiyin bo'lgani uchun
U okean tubida ishlagani uchun
Faqat matematiklar tushungani uchun

131
"Gradient Descent"da "Global Minimum" nima?
Xatolik funksiyasining eng pastki nuqtasi
Eng yuqori xatolik nuqtasi
Modelning o'rtacha tezligi
Ma'lumotlar markazi

132
"Learning Rate" (O'rganish tezligi) belgisi qaysi?
Alpha (α)
Beta (β)
Gamma (γ)
Delta (δ)

133
"Overfitting"ni kamaytirish uchun qatlamdan tasodifiy neyronlarni o'chirish?
Dropout
Scaling
Normalization
Pooling

134
CNN'da "Max Pooling" nima qiladi?
Eng katta qiymatni tanlab, o'lchamni kichraytiradi
Tasvirni yoritadi
Tasvirni o'chiradi
Barcha sonlarni qo'shadi

135
"Stochastic Gradient Descent" bitta iteratsiyada qancha ma'lumot oladi?
Faqat 1 ta namunani
Butun datasetni
Datasetning yarmini
Hech qancha

136
"Fine-tuning" nima?
Oldindan o'qitilgan modelni biroz sozlash
Modelni noldan yozish
Ma'lumotni formatlash
Grafikni bo'yash

137
"Data Leakage" nima?
Test ma'lumotlarining o'qitish jarayoniga kirib qolishi
Ma'lumotning o'chib ketishi
Virus hujumi
Internet tezligi pastligi

138
"Feature Selection" nima?
Eng muhim ustunlarni tanlab olish
Hamma ustunlarni o'chirish
Yangi rasm qo'shish
Modelni sotish

139
"Imbalanced Classification"da qaysi metrika ko'proq muhim?
F1-score yoki AUC-ROC
Accuracy (Aniqlik)
Ma'lumotlar soni
Modelning vazni

140
"Silhouette Score" nima uchun ishlatiladi?
Klasterlash sifatini baholash uchun
Regressiya xatosini topish uchun
Rasm o'lchamini bilish uchun
Parol o'rnatish uchun

141
"Hierarchical Clustering"da qaysi usul ishlatiladi?
Agglomerative yoki Divisive
Faqat K-means
Linear search
Random search

142
"Manhattan Distance" nima?
Nuqtalar orasidagi mutloq farqlar yig'indisi
To'g'ri chiziqli masofa
Faqat doira ichidagi masofa
Masofaning kvadrati

143
"Hyperparameter Tuning" uchun qaysi kutubxona ishlatilishi mumkin?
Optuna yoki GridSearchCV
Matplotlib
NumPy
Requests

144
"Pickle" fayl kengaytmasi MLda nima uchun?
O'qitilgan modelni saqlash uchun
Rasm formatini o'zgartirish uchun
Matnni tarjima qilish uchun
Musiqa tinglash uchun

145
"Early Stopping" nima?
Xatolik kamaymay qolganda o'qitishni to'xtatish
Kompyuterni o'chirish
Modelni noldan boshlash
Ma'lumotni qirqish

146
"Vanishing Gradient" qaysi aktivatsiya funksiyasida ko'p kuzatiladi?
Sigmoid
ReLU
Leaky ReLU
Linear

147
"Weight Initialization" nima?
Neyronlar og'irligiga boshlang'ich qiymat berish
Og'irlikni o'chirib tashlash
Modelni tarozida o'lchash
Ma'lumotni yuklash

148
"Batch Gradient Descent" nima?
Barcha ma'lumotlardan foydalanib xatolikni hisoblash
Faqat bitta rasm bilan ishlash
Tasodifiy son tanlash
Modelni arxivlash

149
"Regularization"ning (L1/L2) asosiy maqsadi?
Overfittingni oldini olish
Modelni tezlashtirish
Ma'lumotni ko'paytirish
Grafikni o'zgartirish

150
"Elastic Net" nima?
L1 va L2 regulyarizatsiyasining yig'indisi
Yangi neyron tarmog'i
Faqat klasterlash turi
Ma'lumotlar ombori

151
Kaggle'da "Leaderboard" nima?
Ishtirokchilarning reyting jadvali
Ma'lumotlar ro'yxati
Kodlar to'plami
O'yin qoidalari

152
"One-Hot Encoding"da 3 ta sinf bo'lsa, nechta ustun hosil bo'ladi?
3 ta
1 ta
0 ta
9 ta

153
"Mean" (O'rtacha qiymat) qanday hisoblanadi?
Barcha sonlar yig'indisi taqsim soni
Eng katta va kichik ayirmasi
Faqat o'rtadagi son
Eng ko'p takrorlangan son

154
"Median" nima?
Saralangan qatorning o'rtasidagi qiymat
Eng ko'p uchraydigan qiymat
Eng katta son
Sonlar yig'indisi

155
"Mode" nima?
Eng ko'p takrorlangan qiymat
Eng kichik qiymat
O'rtacha qiymat
Modelning nomi

156
"Box plot"da o'rtadagi chiziq nimani ko'rsatadi?
Medianani
Maksimum qiymatni
Xatolikni
Model ismini

157
"Standard Deviation" (Standart og'ish) nima?
Ma'lumotlarning o'rtacha qiymatdan tarqoqligi
Modelning narxi
Ma'lumotlar soni
Faqat musbat sonlar

158
MLda "Pipeline" nima?
Ma'lumotga ishlov berish va modelni birlashtirish
Suv quvuri
Kompyuterning sovutish tizimi
Faqat grafik chizish

159
"Data Wrangling" nima?
Ma'lumotni tozalash va tahrirlash jarayoni
Ma'lumotni sotish
Modelni o'qitish
Rasmga olish

160
"Feature Scaling" nima uchun kerak?
Barcha ustunlarni bir xil o'lchamga keltirish uchun
Modelni kattalashtirish uchun
Ranglarni to'g'rilash uchun
Kodni qisqartirish uchun

161
Deep Learning modeli qachon eng yaxshi natija beradi?
Juda katta hajmdagi ma'lumotlar mavjud bo'lganda
Ma'lumotlar juda kam bo'lganda
Faqat Excel fayllarda
Ma'lumotlar tartibsiz bo'lganda

162
Sun’iy neyron tarmoq formulasida 'x' nimani anglatadi?
Kiruvchi ma'lumot (input)
Chiqish natijasi
Xatolik darajasi
O'qitish vaqti

163
ReLU aktivatsiya funksiyasining matematik ko'rinishi?
f(x) = max(0, x)
f(x) = 1 / (1 + e^-x)
f(x) = sin(x)
f(x) = x^2

164
"Overfitting"ni vizual aniqlash uchun qaysi grafik ishlatiladi?
Learning Curve (O'rganish egri chizig'i)
Pie chart
Gantt chart
Radar chart

165
"Natural Language Processing" (NLP) sohasida asosan nima o'rganiladi?
Inson tili va matnlarni tahlil qilish
Faqat ob-havo bashorati
Avtomobil mexanikasi
Kimyoviy formulalar

166
"Sentiment Analysis" nima?
Matnning hissiy ohangini (ijobiy/salbiy) aniqlash
Matnni ovozga aylantirish
Matnni printerdan chiqarish
Parollarni buzish

167
"Chatbot"lar yaratishda asosan qaysi ML yo'nalishi ishlatiladi?
NLP (Natural Language Processing)
Computer Vision
Regressiya
Klasterlash

168
"Word Embedding" nima?
So'zlarni ko'p o'lchamli vektorlar ko'rinishida ifodalash
So'zlarni o'chirib yuborish
Faqat lug'at tuzish
Matnni rasmga olish

169
"Long Short-Term Memory" (LSTM) nima uchun mo'ljallangan?
Uzun ketma-ketlikdagi ma'lumotlarni eslab qolish
Faqat bitta sonni saqlash
Rasm o'lchamini kattalashtirish
Kompyuterni tezlashtirish

170
"Generative Adversarial Networks" (GAN) nima vazifani bajaradi?
Yangi sun'iy ma'lumotlar (masalan, rasm) yaratish
Ma'lumotlarni saralash
Faqat xatolikni hisoblash
Fayllarni arxivlash

171
ML modelni API ko'rinishida taqdim etish uchun qaysi framework ishlatiladi?
FastAPI yoki Flask
Pandas
NumPy
Matplotlib

172
"Cloud Computing" (AWS, Google Cloud) ML uchun nega kerak?
Katta hisoblash quvvati (GPU/TPU) dan foydalanish uchun
Faqat rasm saqlash uchun
Musiqa eshitish uchun
Kod yozishni o'rganish uchun

173
"Model Deployment" nima?
Tayyor modelni foydalanuvchilar uchun ishga tushirish
Modelni o'chirib yuborish
Yangi model sotib olish
Kodni tahrirlash

174
"Hyperparameter Optimization"da "Random Search"ning "Grid Search"dan afzalligi?
Kengroq qidiruv maydonini tezroq qamrab olishi
Har doim bir xil natija berishi
Juda sekin ishlashi
Faqat 2 ta parametr bilan ishlashi

175
"Cost Function" (Qiymat funksiyasi) nima?
Butun dataset bo'yicha o'rtacha xatolik
Modelning bozor narxi
Dasturchining ish haqi
Elektr energiyasi sarfi

176
"Normal Distribution" (Normal taqsimot) grafigi qanday shaklda bo'ladi?
Qo'ng'iroqsimon (Bell curve)
To'g'ri chiziq
Spiral
Doira

177
ML modelning "Robustness"i (Barqarorligi) nima?
Modelning shovqinli ma'lumotlarga bardoshliligi
Modelning rangli ekanligi
Modelning juda kattaligi
Modelning qimmatligi

178
"Black Box model" (Qora quti) deganda nima tushuniladi?
Ichki ishlash mexanizmi inson uchun murakkab bo'lgan model
Faqat qora rangli kompyuter
Hech narsani hisoblamaydigan model
O'chirilgan model

179
"Explainable AI" (XAI) nima?
Model qabul qilgan qarorlarni inson tushunadigan qilib tushuntirish
Modelni yashirib qo'yish
Modelni tezroq ishlatish
Faqat robototexnika

180
"Reinforcement Learning"da "Agent" nima?
Qaror qabul qiluvchi va o'rganuvchi ob'ekt
Faqat dasturchi
Ma'lumotlar bazasi
Kompyuter sichqonchasi

181
"Reinforcement Learning"da "Reward" (Mukofot) nima?
Agentning to'g'ri harakati uchun beriladigan ball
Pul mablag'i
Modelning nomi
Xatolik koeffitsienti

182
"Object Detection" (Ob'ektlarni aniqlash) nima?
Tasvirdagi ob'ektlarni topish va ularni belgilash
Matnni tarjima qilish
Ovozni yozib olish
Faqat rasm chizish

183
"Face Recognition" (Yuzni tanish) qaysi sohaga kiradi?
Computer Vision
NLP
Regressiya
Klasterlash

184
"AutoML" nima?
ML jarayonlarini (model tanlash, sozlash) avtomatlashtirish
Avtomatik haydaladigan mashina
Faqat matematik hisoblagich
O'z-o'zini o'chiradigan kod

185
"Big Data" nima?
An'anaviy usullar bilan qayta ishlab bo'lmaydigan ulkan ma'lumotlar
Faqat 1 GB hajmli fayl
O'yin dasturi
Internet tezligi

186
"Spark" va "Hadoop" nima uchun ishlatiladi?
Katta hajmdagi ma'lumotlarni parallel qayta ishlash uchun
Rasm tahrirlash uchun
Faqat Python o'rnatish uchun
Sayt yaratish uchun

187
"Feature Extraction" nima?
Ma'lumotlardan muhim xususiyatlarni ajratib olish
Ma'lumotni o'chirib yuborish
Modelni arxivlash
Grafikni bo'yash

188
"Correlation does not imply causation" jumlasi nimani anglatadi?
Ikki narsa bog'liqligi biri ikkinchisiga sabab degani emas
Hamma narsa bir-biriga sababchi
Bog'liqlik yo'q degani
Matematika noto'g'ri degani

189
"Time Series Analysis" (Vaqtli qatorlar tahlili) nima uchun?
Vaqt o'tishi bilan o'zgaruvchi ma'lumotlarni bashorat qilish
Faqat soatni to'g'rilash
O'tmishni o'chirish
Rasm sifatini oshirish

190
"A/B Testing" nima?
Ikki xil model yoki variantni solishtirish usuli
Alifboni o'rganish
Faqat xatolarni sanash
Kompyuterni formatlash

191
MLda "Cold Start" muammosi nima?
Yangi foydalanuvchi haqida ma'lumot yo'qligi sababli tavsiya bera olmaslik
Kompyuterning isib ketishi
Modelning juda sekin o'qishi
Internet yo'qligi

192
"Recommendation System" (Tavsiya tizimi) ga misol?
Netflix yoki YouTube tavsiyalari
Oddiy kalkulyator
Antivirus
Operatsion tizim

193
"Collaborative Filtering" nima?
O'xshash foydalanuvchilar qiziqishiga qarab tavsiya berish
Ma'lumotni guruhlab o'chirish
Faqat sonlarni saralash
Rasmni filtrlash

194
"Content-based Filtering" nima?
Ob'ektning xususiyatlariga qarab tavsiya berish
Internet saytlarini bloklash
Faqat yangiliklar o'qish
Modelni sotish

195
"MLOps" nima?
ML modellarni ishlab chiqish va ulardan foydalanishni boshqarish
Faqat ML darsi
Operatsion tizim nomi
Matematik o'yin

196
"Data Governance" nima?
Ma'lumotlar xavfsizligi va sifatini nazorat qilish
Ma'lumotlarni sotish
Kompyuterni boshqarish
Sayt yaratish

197
"Ethics in AI" (Sun'iy intellekt etikasi) nima?
AI tizimlarining adolatli va xavfsiz bo'lishini ta'minlash
AIni odamlardan ustun qilish
AIni pullik qilish
AIdan voz kechish

198
"Bias in Data" (Ma'lumotlardagi og'ish) natijasi nima bo'lishi mumkin?
Modelning nohaq yoki noto'g'ri qaror qabul qilishi
Modelning tezlashishi
Grafikning chiroyli bo'lishi
Ma'lumotning ko'payishi

199
ML mutaxassisi uchun eng muhim dasturlash tili qaysi?
Python
Pascal
HTML
CSS

200
ML loyihasining yakuniy maqsadi nima?
Ma'lumotlardan foydali bilim olish va muammolarni hal qilish
Faqat kod yozish
Kompyuterni band qilish
Grafiklar chizish
`;

function parseQuestions(text) {
  return text
    .split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      const lines = block.split(/\n/).map(line => line.trim()).filter(Boolean);
      const question = lines[1] || "";
      const options = lines.slice(2, 6);
      return { id: `q${index + 1}`, text: question, options, answer: 0 };
    });
}

function shuffleQuestion(question) {
  const answerIndex = Math.floor(Math.random() * 4);
  const correctOption = question.options[0];
  const otherOptions = question.options.slice(1).sort(() => Math.random() - 0.5);
  const shuffledOptions = Array(4);
  shuffledOptions[answerIndex] = correctOption;

  let otherCursor = 0;
  for (let i = 0; i < 4; i += 1) {
    if (i !== answerIndex) {
      shuffledOptions[i] = otherOptions[otherCursor];
      otherCursor += 1;
    }
  }

  return { ...question, options: shuffledOptions, answer: answerIndex };
}

function buildTickets() {
  return Array.from({ length: 4 }, (_, ticketIndex) => {
    const start = ticketIndex * 50;
    const end = start + 50;
    return questions.slice(start, end).map(shuffleQuestion);
  });
}

const questions = parseQuestions(quizText);
const letters = ["A", "B", "C", "D"];

export default function App() {
  const [tickets, setTickets] = useState(buildTickets);
  const [started, setStarted] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [helpedQuestions, setHelpedQuestions] = useState([]);

  const activeQuestions = selectedTicket === null ? tickets[0] : tickets[selectedTicket];
  const currentQuestion = activeQuestions?.[current];
  const helpShown = helpedQuestions[current];
  const correctLetter = letters[currentQuestion?.answer ?? 0];
  const correctText = currentQuestion?.options?.[currentQuestion.answer] ?? "";
  const score = answers.reduce((acc, answer, index) => {
    const q = activeQuestions?.[index];
    return acc + (answer === q?.answer ? 1 : 0);
  }, 0);
  const percent = activeQuestions?.length ? Math.round((score / activeQuestions.length) * 100) : 0;

  const selectAnswer = (index) => {
    const next = [...answers];
    next[current] = index;
    setAnswers(next);
  };

  const nextQuestion = () => {
    if (current < activeQuestions.length - 1) {
      setCurrent(current + 1);
    } else {
      setSubmitted(true);
    }
  };

  const startTicket = (ticketIndex) => {
    setTickets(buildTickets());
    setSelectedTicket(ticketIndex);
    setStarted(true);
    setCurrent(0);
    setAnswers([]);
    setSubmitted(false);
    setHelpedQuestions([]);
  };

  const resetQuiz = () => {
    setTickets(buildTickets());
    setSelectedTicket(null);
    setStarted(false);
    setCurrent(0);
    setAnswers([]);
    setSubmitted(false);
    setHelpedQuestions([]);
  };

  if (!started) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a, #1e3a8a)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Segoe UI, sans-serif", padding: 24 }}>
        <div style={{ maxWidth: 760, width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 28, boxShadow: "0 20px 45px rgba(0,0,0,0.2)" }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>🤖</div>
          <h1 style={{ margin: 0, fontSize: 30 }}>Machine Learning Testi</h1>
          <p style={{ color: "#cbd5e1", fontSize: 16, lineHeight: 1.6, marginTop: 12 }}>
            Ushbu test 4 ta biletga bo‘lingan. Har bir bilet 50 ta savoldan iborat va to‘g‘ri javob tasodifiy holda har qanday variantga tushadi.
          </p>
          <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 14px" }}><strong>200</strong> ta savol</div>
            <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 14px" }}><strong>4</strong> ta bilet</div>
            
          </div>
          <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
            {tickets.map((ticket, index) => (
              <button key={index} onClick={() => startTicket(index)} style={{ border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.08)", color: "#fff", padding: "12px 14px", borderRadius: 12, cursor: "pointer", textAlign: "left" }}>
                <strong>Bilet {index + 1}</strong>
                <div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 4 }}>{ticket.length} ta savol • 50 ta bo‘lim</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a, #1e3a8a)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Segoe UI, sans-serif", padding: 24 }}>
        <div style={{ maxWidth: 720, width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 28 }}>
          <h2 style={{ marginTop: 0 }}>Bilet yakunlandi</h2>
          <p style={{ color: "#cbd5e1", fontSize: 18, lineHeight: 1.6 }}>
            Siz {score} ta savolga to‘g‘ri javob berdingiz. Umumiy natija: <strong>{percent}%</strong>
          </p>
          <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 10 }}>
            {activeQuestions.map((q, idx) => {
              const isCorrect = answers[idx] === q.answer;
              return (
                <div key={q.id} style={{ width: "100%", background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "12px 14px", border: `1px solid ${isCorrect ? "rgba(34,197,94,0.4)" : "rgba(248,113,113,0.35)"}` }}>
                  <div style={{ fontSize: 14, color: "#e2e8f0", marginBottom: 6 }}>{idx + 1}. {q.text}</div>
                  <div style={{ fontSize: 13, color: isCorrect ? "#86efac" : "#fda4af" }}>
                    {isCorrect ? "To‘g‘ri" : `Noto‘g‘ri • To‘g‘ri javob: ${letters[q.answer]}`}
                  </div>
                </div>
              );
            })}
          </div>
          <button onClick={resetQuiz} style={{ marginTop: 24, border: "none", background: "linear-gradient(135deg, #3b82f6, #2563eb)", color: "#fff", padding: "12px 18px", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Yana bilet tanlash
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a, #1e3a8a)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Segoe UI, sans-serif", padding: 24 }}>
      <div style={{ maxWidth: 760, width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div>
            <div style={{ color: "#93c5fd", fontSize: 13, textTransform: "uppercase", letterSpacing: 1 }}>Bilet {selectedTicket + 1}</div>
            <h2 style={{ margin: "4px 0 0", fontSize: 24 }}>{current + 1}. savol</h2>
          </div>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 999, padding: "8px 12px", fontSize: 14 }}>
            {current + 1}/{activeQuestions.length}
          </div>
        </div>

        <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: 18, marginBottom: 16 }}>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.7 }}>{currentQuestion.text}</p>
        </div>

        <button
          onClick={() => setHelpedQuestions(prev => {
            const next = [...prev];
            next[current] = true;
            return next;
          })}
          disabled={helpShown}
          style={{ width: "100%", marginBottom: 12, border: "none", background: helpShown ? "rgba(34,197,94,0.2)" : "rgba(255,255,255,0.12)", color: "#fff", padding: "10px 14px", borderRadius: 12, cursor: helpShown ? "default" : "pointer", textAlign: "left" }}
        >
          {helpShown ? `Yordam: ${correctLetter}. ${correctText}` : "Yordam"}
        </button>

        <div style={{ display: "grid", gap: 10 }}>
          {currentQuestion.options.map((option, idx) => {
            const selected = answers[current] === idx;
            return (
              <button
                key={`${currentQuestion.id}-${idx}`}
                onClick={() => selectAnswer(idx)}
                style={{ textAlign: "left", border: selected ? "1px solid #38bdf8" : "1px solid rgba(255,255,255,0.12)", background: selected ? "rgba(56,189,248,0.18)" : "rgba(255,255,255,0.06)", color: "#fff", padding: "12px 14px", borderRadius: 12, cursor: "pointer" }}
              >
                <strong style={{ marginRight: 8 }}>{letters[idx]}.</strong> {option}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(10, minmax(0, 1fr))", gap: 8 }}>
            {activeQuestions.map((_, idx) => {
              const answered = typeof answers[idx] === "number";
              const isCurrent = current === idx;
              return (
                <button
                  key={`${currentQuestion.id}-${idx}`}
                  onClick={() => setCurrent(idx)}
                  style={{ minHeight: 32, borderRadius: 8, border: isCurrent ? "1px solid #38bdf8" : "1px solid rgba(255,255,255,0.12)", background: isCurrent ? "rgba(56,189,248,0.18)" : answered ? "rgba(34,197,94,0.18)" : "rgba(255,255,255,0.08)", color: "#fff", cursor: "pointer", fontSize: 12, padding: "4px 0" }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <button onClick={() => setCurrent(Math.max(0, current - 1))} style={{ border: "none", background: "rgba(255,255,255,0.12)", color: "#fff", padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}>
              Oldingi
            </button>
            <button onClick={nextQuestion} style={{ border: "none", background: "linear-gradient(135deg, #3b82f6, #2563eb)", color: "#fff", padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}>
              {current === activeQuestions.length - 1 ? "Yakunlash" : "Keyingi"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
