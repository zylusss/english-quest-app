(() => {
  'use strict';

  const STORAGE_KEY = 'engquest_v1_state';

  const PLACEMENT_QUESTIONS = [
    {
      levelLabel: 'ระดับ 1: ง่ายมาก (ทักทาย)',
      question: 'เมื่อพบเพื่อนใหม่ในตอนเช้า ควรพูดทักทายว่าอย่างไร?',
      sub: 'เลือกคำทักทายภาษาอังกฤษที่ถูกต้อง',
      options: ['Good morning!', 'Good night!', 'See you yesterday!', 'Thank you very much!'],
      correctIndex: 0,
      explanation: '"Good morning!" แปลว่า สวัสดีตอนเช้า ส่วน "Good night!" ใช้บอกราตรีสวัสดิ์ก่อนนอน'
    },
    {
      levelLabel: 'ระดับ 2: ง่าย (สรรพนามและกริยา)',
      question: 'ข้อใดเติมคำในช่องว่างได้ถูกต้อง: "She ____ a teacher."',
      sub: 'เลือก Verb to be ที่ใช้กับประธานเอกพจน์ "She"',
      options: ['am', 'are', 'is', 'be'],
      correctIndex: 2,
      explanation: 'ประธานเอกพจน์ (He, She, It) ใช้คู่กับ "is" เสมอ -> She is a teacher.'
    },
    {
      levelLabel: 'ระดับ 3: ปานกลาง (คำบุพบทบอกเวลา)',
      question: 'เติมคำให้สมบูรณ์: "I usually wake up ____ 7:00 AM."',
      sub: 'เลือก Preposition ที่ใช้บอกเวลาเฉพาะเจาะจง',
      options: ['in', 'on', 'at', 'by'],
      correctIndex: 2,
      explanation: 'ใช้ "at" กับเวลาที่ระบุเป็นนาฬิกา (เช่น at 7:00 AM, at noon)'
    },
    {
      levelLabel: 'ระดับ 4: ค่อนข้างยาก (อดีตกาล Past Tense)',
      question: 'ถ้าต้องการบอกว่า "เมื่อวานฉันไปตลาด" ข้อใดถูกต้อง?',
      sub: 'เลือกประโยค Past Simple Tense ที่ถูกต้อง',
      options: ['I go to the market yesterday.', 'I went to the market yesterday.', 'I going to the market yesterday.', 'I gone to the market yesterday.'],
      correctIndex: 1,
      explanation: 'มีคำว่า "yesterday" (เมื่อวาน) จึงต้องใช้กริยาช่อง 2 ของ go ซึ่งก็คือ "went"'
    },
    {
      levelLabel: 'ระดับ 5: ท้าทาย (สำนวนและโครงสร้างประโยค)',
      question: 'ประโยค "If it rains tomorrow, I ____ at home." ควรเติมคำใด?',
      sub: 'First Conditional (เงื่อนไขที่เป็นไปได้ในอนาคต)',
      options: ['stay', 'stayed', 'will stay', 'staying'],
      correctIndex: 2,
      explanation: 'โครงสร้าง If-Clause แบบที่ 1: If + Present Simple, S + will + V.inf -> "I will stay at home."'
    }
  ];

  const UNITS = [
    {
      id: 'u1', number: 1, themeColor: 'emerald',
      title: 'Unit 1: พื้นฐานการทักทายและชีวิตประจำวัน',
      subtitle: 'เริ่มต้นปูพื้นฐานคำศัพท์และประโยคที่ใช้บ่อยที่สุด',
      lessons: [
        {
          id: 'u1-l1', title: 'คำทักทายและการแนะนำตัว', desc: 'ทักทาย ถามสารทุกข์สุกดิบ และบอกชื่อตัวเอง', icon: '👋', completionBonus: 30,
          questions: [
            { type: 'choice', promptTh: 'ถ้ามีคนถามว่า "How are you?" คุณควรตอบว่าอย่างไร?', audioText: 'How are you?', options: ['I am fine, thank you.', 'My name is Mali.', 'Good night.', 'See you tomorrow.'], correctIndex: 0, explanation: '"How are you?" แปลว่า คุณสบายดีไหม คำตอบมาตรฐานคือ "I am fine, thank you."', vocab: { en: 'How are you? / I am fine', th: 'คุณสบายดีไหม / ฉันสบายดี' } },
            { type: 'builder', promptTh: 'เรียงคำให้เป็นประโยค: "ยินดีที่ได้รู้จักคุณ"', audioText: 'Nice to meet you', words: ['meet', 'Nice', 'you', 'to'], answer: ['Nice', 'to', 'meet', 'you'], explanation: '"Nice to meet you." เป็นสำนวนสุภาพที่ใช้เมื่อพบกันครั้งแรก', vocab: { en: 'Nice to meet you', th: 'ยินดีที่ได้รู้จักคุณ' } },
            { type: 'listening', promptTh: 'ฟังเสียงภาษาอังกฤษแล้วเลือกความหมายภาษาไทยที่ถูกต้อง', audioText: 'Good afternoon, nice to see you.', options: ['สวัสดีตอนบ่าย ยินดีที่ได้พบคุณ', 'ราตรีสวัสดิ์ แล้วพบกันใหม่พรุ่งนี้', 'สวัสดีตอนเช้า คุณชื่ออะไร', 'ขอโทษครับ ทางนี้ไปยังไง'], correctIndex: 0, explanation: '"Good afternoon" = สวัสดีตอนบ่าย และ "nice to see you" = ยินดีที่ได้พบคุณ', vocab: { en: 'Good afternoon', th: 'สวัสดีตอนบ่าย' } },
            { type: 'choice', promptTh: 'คำว่า "Excuse me" มักใช้ในสถานการณ์ใด?', audioText: 'Excuse me', options: ['ขอโทษอย่างสุภาพก่อนขอทางหรือถามคำถาม', 'กล่าวขอบคุณเมื่อได้รับของขวัญ', 'บอกลาเพื่อนก่อนกลับบ้าน', 'แสดงความยินดีกับเพื่อน'], correctIndex: 0, explanation: '"Excuse me" ใช้พูดนำก่อนขอความช่วยเหลือ ขอทาง หรือขัดจังหวะอย่างสุภาพ', vocab: { en: 'Excuse me', th: 'ขอโทษครับ/ค่ะ (ใช้เกริ่นก่อนถามหรือขอทาง)' } },
            { type: 'builder', promptTh: 'เรียงคำให้เป็นประโยค: "ฉันชื่อต้น"', audioText: 'My name is Ton.', words: ['Ton.', 'name', 'My', 'is'], answer: ['My', 'name', 'is', 'Ton.'], explanation: 'ใช้ "My name is + ชื่อ" เพื่อแนะนำชื่อของตนเองอย่างสุภาพ', vocab: { en: 'My name is ...', th: 'ฉันชื่อ ...' } }
          ]
        },
        {
          id: 'u1-l2', title: 'สรรพนามและ Verb to be', desc: 'การใช้ I, You, We, They, He, She กับ am/is/are', icon: '👤', completionBonus: 30,
          questions: [
            { type: 'choice', promptTh: 'เลือกคำที่ถูกต้อง: "They ____ my best friends."', audioText: 'They are my best friends.', options: ['is', 'am', 'are', 'be'], correctIndex: 2, explanation: '"They" (พวกเขา) เป็นประธานพหูพจน์ จึงต้องใช้คู่กับ "are" เสมอ', vocab: { en: 'Best friends', th: 'เพื่อนสนิท' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกว่าคุณได้ยินประโยคใด', audioText: 'She is a kind doctor.', options: ['She is a kind teacher.', 'She is a kind doctor.', 'He is a good doctor.', 'They are kind doctors.'], correctIndex: 1, explanation: 'She is a kind doctor. แปลว่า เธอเป็นคุณหมอที่ใจดี', vocab: { en: 'Kind doctor', th: 'คุณหมอที่ใจดี' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ฉันเป็นนักเรียน"', audioText: 'I am a student.', words: ['student.', 'I', 'a', 'am'], answer: ['I', 'am', 'a', 'student.'], explanation: 'I ใช้คู่กับ am และใช้ "a" นำหน้าคำนามนับได้เอกพจน์ (a student)', vocab: { en: 'Student', th: 'นักเรียน / นักศึกษา' } },
            { type: 'choice', promptTh: 'ข้อใดใช้คำสรรพนามแทน "แมวของฉัน 1 ตัว" ได้ถูกต้อง?', audioText: 'It is very cute.', options: ['He', 'We', 'It', 'They'], correctIndex: 2, explanation: 'ใช้ "It" แทนสัตว์ สิ่งของ หรือสถานที่ที่มีจำนวน 1 สิ่ง', vocab: { en: 'Very cute', th: 'น่ารักมาก' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "เขาเป็นครูของพวกเรา"', audioText: 'He is our teacher.', words: ['teacher.', 'our', 'is', 'He'], answer: ['He', 'is', 'our', 'teacher.'], explanation: 'He (เอกพจน์) ใช้กับ is และ "our" แปลว่า ของพวกเรา', vocab: { en: 'Our teacher', th: 'คุณครูของพวกเรา' } }
          ]
        },
        {
          id: 'u1-l3', title: 'กริยาพื้นฐานในชีวิตประจำวัน', desc: 'คำกริยาที่ใช้บอกกิจกรรมประจำวัน เช่น กิน ดื่ม เดิน นอน', icon: '🏃', completionBonus: 35,
          questions: [
            { type: 'choice', promptTh: 'ประโยค "I drink water every morning." แปลว่าอะไร?', audioText: 'I drink water every morning.', options: ['ฉันดื่มน้ำทุกเช้า', 'ฉันกินข้าวทุกเย็น', 'ฉันวิ่งออกกำลังกายทุกวัน', 'ฉันอ่านหนังสือทุกคืน'], correctIndex: 0, explanation: 'drink = ดื่ม, water = น้ำ, every morning = ทุกๆ ตอนเช้า', vocab: { en: 'Drink water', th: 'ดื่มน้ำ' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ฉันชอบดื่มกาแฟ"', audioText: 'I like to drink coffee.', words: ['coffee.', 'to', 'I', 'drink', 'like'], answer: ['I', 'like', 'to', 'drink', 'coffee.'], explanation: 'เมื่อตามหลัง "like" ด้วยคำกริยา ใช้โครงสร้าง like + to + V.inf (like to drink)', vocab: { en: 'Like to drink coffee', th: 'ชอบดื่มกาแฟ' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกความหมายภาษาไทยที่ถูกต้อง', audioText: 'We read books at the library.', options: ['พวกเราอ่านหนังสือที่ห้องสมุด', 'พวกเราซื้อหนังสือที่ร้านค้า', 'พวกเราเขียนจดหมายในห้องเรียน', 'พวกเราฟังเพลงที่บ้าน'], correctIndex: 0, explanation: 'read books = อ่านหนังสือ, library = ห้องสมุด', vocab: { en: 'Library', th: 'ห้องสมุด' } },
            { type: 'choice', promptTh: 'คำกริยา "Sleep" หมายถึงการกระทำใด?', audioText: 'Sleep well.', options: ['เดิน', 'เขียน', 'นอนหลับ', 'กระโดด'], correctIndex: 2, explanation: 'Sleep = นอนหลับ (เช่น Sleep well = นอนหลับฝันดี)', vocab: { en: 'Sleep well', th: 'นอนหลับฝันดี' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "เธอเดินไปโรงเรียน"', audioText: 'She walks to school.', words: ['to', 'walks', 'school.', 'She'], answer: ['She', 'walks', 'to', 'school.'], explanation: 'ประธานเอกพจน์ "She" ใน Present Simple ต้องเติม -s ที่คำกริยา -> walks', vocab: { en: 'Walk to school', th: 'เดินไปโรงเรียน' } }
          ]
        }
      ]
    },
    {
      id: 'u2', number: 2, themeColor: 'sky',
      title: 'Unit 2: การสื่อสารในชีวิตจริง',
      subtitle: 'ตัวเลข เวลา การถามทาง และการสั่งอาหารอย่างมั่นใจ',
      lessons: [
        {
          id: 'u2-l1', title: 'ตัวเลข เวลา และวันในสัปดาห์', desc: 'การถาม-ตอบเวลา และคำศัพท์เกี่ยวกับวัน', icon: '⏰', completionBonus: 40,
          questions: [
            { type: 'choice', promptTh: 'ถ้าต้องการถามเวลาชาวต่างชาติ ควรถามว่าอย่างไร?', audioText: 'What time is it?', options: ['What time is it?', 'How much is it?', 'Where do you live?', 'What day is your birthday?'], correctIndex: 0, explanation: '"What time is it?" เป็นประโยคมาตรฐานสำหรับถามว่า ตอนนี้กี่โมงแล้ว?', vocab: { en: 'What time is it?', th: 'ตอนนี้กี่โมงแล้ว?' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกว่าการประชุมเริ่มกี่โมง', audioText: 'The meeting starts at nine thirty AM.', options: ['8:30 น.', '9:00 น.', '9:30 น.', '10:30 น.'], correctIndex: 2, explanation: 'nine thirty AM = 9 โมง 30 นาที (ช่วงเช้า)', vocab: { en: 'The meeting starts at ...', th: 'การประชุมเริ่มเวลา ...' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ตอนนี้เวลาแปดโมงเช้า"', audioText: 'It is eight AM.', words: ['AM.', 'is', 'It', 'eight'], answer: ['It', 'is', 'eight', 'AM.'], explanation: 'AM ใช้บอกเวลาก่อนเที่ยง (00:00 - 11:59) ส่วน PM ใช้หลังเที่ยง', vocab: { en: 'Eight AM', th: 'เวลา 8 โมงเช้า' } },
            { type: 'choice', promptTh: 'วันใดต่อไปนี้คือ "วันพฤหัสบดี"?', audioText: 'Thursday', options: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], correctIndex: 2, explanation: 'Tuesday (อังคาร), Wednesday (พุธ), Thursday (พฤหัสบดี), Friday (ศุกร์)', vocab: { en: 'Thursday', th: 'วันพฤหัสบดี' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "วันนี้เป็นวันศุกร์"', audioText: 'Today is Friday.', words: ['Friday.', 'is', 'Today'], answer: ['Today', 'is', 'Friday.'], explanation: 'ชื่อวันในภาษาอังกฤษต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่เสมอ เช่น Friday', vocab: { en: 'Today is Friday', th: 'วันนี้เป็นวันศุกร์' } }
          ]
        },
        {
          id: 'u2-l2', title: 'การถามทางและสถานที่', desc: 'คำศัพท์บอกทิศทางและสถานที่สำคัญในเมือง', icon: '🧭', completionBonus: 40,
          questions: [
            { type: 'choice', promptTh: 'คำว่า "Turn left" หมายถึงทิศทางใด?', audioText: 'Turn left', options: ['ตรงไปข้างหน้า', 'เลี้ยวขวา', 'เลี้ยวซ้าย', 'เดินย้อนกลับ'], correctIndex: 2, explanation: 'Turn left = เลี้ยวซ้าย, Turn right = เลี้ยวขวา, Go straight = ตรงไป', vocab: { en: 'Turn left / Turn right', th: 'เลี้ยวซ้าย / เลี้ยวขวา' } },
            { type: 'builder', promptTh: 'เรียงประโยคถามทาง: "สถานีรถไฟอยู่ที่ไหน?"', audioText: 'Where is the train station?', words: ['station?', 'is', 'Where', 'train', 'the'], answer: ['Where', 'is', 'the', 'train', 'station?'], explanation: 'ใช้ "Where is + สถานที่?" เพื่อถามตำแหน่งที่ตั้งของสถานที่นั้นๆ', vocab: { en: 'Train station', th: 'สถานีรถไฟ' } },
            { type: 'listening', promptTh: 'ฟังเสียงบอกทางแล้วเลือกคำแปลที่ตรงกัน', audioText: 'Go straight and turn right at the bank.', options: ['ตรงไปแล้วเลี้ยวขวาที่ธนาคาร', 'เลี้ยวซ้ายแล้วตรงไปที่โรงพยาบาล', 'ตรงไปแล้วเลี้ยวซ้ายที่สนามบิน', 'ข้ามถนนหน้าธนาคารแล้วเลี้ยวซ้าย'], correctIndex: 0, explanation: 'Go straight = ตรงไป, turn right = เลี้ยวขวา, at the bank = ที่ธนาคาร', vocab: { en: 'Go straight', th: 'เดิน/ขับตรงไป' } },
            { type: 'choice', promptTh: '"Hospital" คือสถานที่ใด?', audioText: 'Hospital', options: ['สนามบิน', 'โรงพยาบาล', 'สถานีตำรวจ', 'ไปรษณีย์'], correctIndex: 1, explanation: 'Hospital = โรงพยาบาล, Airport = สนามบิน, Police station = สถานีตำรวจ', vocab: { en: 'Hospital', th: 'โรงพยาบาล' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ร้านกาแฟอยู่ใกล้ธนาคาร"', audioText: 'The coffee shop is near the bank.', words: ['bank.', 'near', 'coffee', 'is', 'the', 'The', 'shop'], answer: ['The', 'coffee', 'shop', 'is', 'near', 'the', 'bank.'], explanation: 'คำว่า "near" แปลว่า ใกล้ (อยู่ใกล้กับสถานที่ใด)', vocab: { en: 'Near the bank', th: 'อยู่ใกล้ธนาคาร' } }
          ]
        },
        {
          id: 'u2-l3', title: 'อาหารและการสั่งอาหาร', desc: 'สั่งอาหาร เครื่องดื่ม และถามราคาที่ร้านอาหาร', icon: '🍜', completionBonus: 45,
          questions: [
            { type: 'choice', promptTh: 'หากต้องการถามราคาสินค้าหรืออาหาร ต้องพูดว่าอย่างไร?', audioText: 'How much is this?', options: ['How many are you?', 'How much is this?', 'What is your favorite food?', 'Where is the kitchen?'], correctIndex: 1, explanation: '"How much is this?" ใช้ถามราคาของสิ่งของชิ้นนี้ว่าเท่าไหร่', vocab: { en: 'How much is this?', th: 'ชิ้นนี้ราคาเท่าไหร่?' } },
            { type: 'builder', promptTh: 'เรียงประโยคสั่งอาหารอย่างสุภาพ: "ฉันขอเมนูหน่อยได้ไหม?"', audioText: 'Can I have the menu?', words: ['menu?', 'I', 'the', 'Can', 'have'], answer: ['Can', 'I', 'have', 'the', 'menu?'], explanation: '"Can I have ...?" เป็นวิธีขอหรือสั่งอาหารที่สุภาพและใช้บ่อยมาก', vocab: { en: 'Can I have the menu?', th: 'ฉันขอเมนูหน่อยได้ไหม?' } },
            { type: 'listening', promptTh: 'ฟังเสียงสั่งอาหารแล้วเลือกประโยคที่ได้ยิน', audioText: 'I would like fried rice without spicy, please.', options: ['I would like fried rice without spicy, please.', 'I would like noodle soup with spicy, please.', 'I want iced tea without sugar, please.', 'Can I have steamed rice and soup, please?'], correctIndex: 0, explanation: 'would like = ต้องการ/ขอสั่ง (สุภาพ), fried rice = ข้าวผัด, without = ไม่ใส่', vocab: { en: 'I would like ...', th: 'ฉันขอสั่ง ... (สุภาพ)' } },
            { type: 'choice', promptTh: 'เมื่อทานเสร็จแล้ว ต้องการเรียกพนักงานมาเก็บเงิน ควรพูดว่าอย่างไร?', audioText: 'Check, please.', options: ['Check, please.', 'Delicious, please.', 'Menu, please.', 'Welcome, please.'], correctIndex: 0, explanation: '"Check, please." หรือ "Bill, please." ใช้เรียกพนักงานมาเก็บเงิน', vocab: { en: 'Check, please.', th: 'เก็บเงินด้วยครับ/ค่ะ' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "อาหารจานนี้อร่อยมาก"', audioText: 'This food is very delicious.', words: ['is', 'This', 'very', 'food', 'delicious.'], answer: ['This', 'food', 'is', 'very', 'delicious.'], explanation: 'delicious แปลว่า อร่อย (ใช้ very ขยายเพื่อเน้นว่า อร่อยมาก)', vocab: { en: 'Very delicious', th: 'อร่อยมาก' } }
          ]
        }
      ]
    },
    {
      id: 'u3', number: 3, themeColor: 'violet',
      title: 'Unit 3: ไวยากรณ์และการสนทนาคล่องแคล่ว',
      subtitle: 'ยกระดับการสื่อสารด้วย Tense การเปรียบเทียบ และสำนวนที่ใช้จริง',
      lessons: [
        {
          id: 'u3-l1', title: 'Present vs Past Tense', desc: 'แยกแยะเหตุการณ์ปัจจุบันและอดีตได้อย่างแม่นยำ', icon: '⏳', completionBonus: 50,
          questions: [
            { type: 'choice', promptTh: 'ข้อใดเป็นประโยคบอกเล่าเหตุการณ์ใน "อดีต" (Past Tense)?', audioText: 'She watched a movie last night.', options: ['She watches a movie every day.', 'She watched a movie last night.', 'She is watching a movie now.', 'She will watch a movie tomorrow.'], correctIndex: 1, explanation: 'watched เติม -ed และมีคำว่า last night (เมื่อคืน) บ่งบอกถึงอดีตชัดเจน', vocab: { en: 'Last night', th: 'เมื่อคืนนี้' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ฉันไปทำงานเมื่อวานนี้"', audioText: 'I went to work yesterday.', words: ['yesterday.', 'went', 'work', 'I', 'to'], answer: ['I', 'went', 'to', 'work', 'yesterday.'], explanation: 'went เป็นกริยาช่อง 2 (อดีต) ของ go เมื่อพูดถึง yesterday จึงต้องใช้ went', vocab: { en: 'Went to work', th: 'ไปทำงาน (อดีต)' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกความหมายที่ถูกต้อง', audioText: 'We ate dinner together two days ago.', options: ['พวกเรากินข้าวเย็นด้วยกันเมื่อสองวันที่แล้ว', 'พวกเราจะกินข้าวเย็นด้วยกันพรุ่งนี้', 'พวกเรากำลังทำอาหารเย็นอยู่ในครัว', 'พวกเราดื่มกาแฟด้วยกันทุกเช้า'], correctIndex: 0, explanation: 'ate เป็นรูปอดีตของ eat และ two days ago แปลว่า เมื่อ 2 วันที่แล้ว', vocab: { en: 'Two days ago', th: 'เมื่อสองวันที่แล้ว' } },
            { type: 'choice', promptTh: 'รูปอดีต (V.2) ของคำว่า "eat" (กิน) คือข้อใด?', audioText: 'ate', options: ['eated', 'ate', 'eating', 'eats'], correctIndex: 1, explanation: 'eat -> ate -> eaten เป็นกริยาอปกติ (Irregular Verb) ที่เปลี่ยนรูปเมื่อเป็นอดีต', vocab: { en: 'Eat / Ate', th: 'กิน (ปัจจุบัน / อดีต)' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "เขาซื้อรถใหม่เมื่อปีที่แล้ว"', audioText: 'He bought a new car last year.', words: ['last', 'bought', 'car', 'He', 'a', 'new', 'year.'], answer: ['He', 'bought', 'a', 'new', 'car', 'last', 'year.'], explanation: 'bought เป็นรูปอดีต (V.2) ของ buy (ซื้อ) ใช้กับคำบอกเวลาในอดีต last year', vocab: { en: 'Bought (V.2 of buy)', th: 'ซื้อแล้ว (อดีต)' } }
          ]
        },
        {
          id: 'u3-l2', title: 'การเปรียบเทียบ (Comparison)', desc: 'การเปรียบเทียบขั้นกว่า (-er / more) และขั้นสูงสุด', icon: '⚖️', completionBonus: 50,
          questions: [
            { type: 'choice', promptTh: 'เติมคำขั้นกว่า: "Bangkok is ____ than Chiang Mai." (ใหญ่กว่า)', audioText: 'Bangkok is bigger than Chiang Mai.', options: ['big', 'bigger', 'biggest', 'more big'], correctIndex: 1, explanation: 'big เป็นคำสั้น 1 พยางค์ มีสระ 1 ตัวสะกด 1 ตัว ให้เบิ้ลตัวสะกดแล้วเติม -er เป็น bigger than', vocab: { en: 'Bigger than', th: 'ใหญ่กว่า' } },
            { type: 'choice', promptTh: 'ข้อใดใช้เปรียบเทียบคำว่า "expensive" (แพง) ขั้นกว่าได้ถูกต้อง?', audioText: 'more expensive', options: ['expensiver', 'more expensive', 'most expensive', 'expensivest'], correctIndex: 1, explanation: 'คำคุณศัพท์ที่มี 2-3 พยางค์ขึ้นไป (เช่น expensive) ใช้ "more + adj" ในขั้นกว่า', vocab: { en: 'More expensive', th: 'แพงกว่า' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกว่ากระเป๋าใบไหนราคาถูกกว่า', audioText: 'This blue bag is cheaper than the red one.', options: ['กระเป๋าสีฟ้าถูกกว่าสีแดง', 'กระเป๋าสีแดงถูกกว่าสีฟ้า', 'กระเป๋าทั้งสองใบราคาเท่ากัน', 'กระเป๋าสีฟ้าแพงที่สุดในร้าน'], correctIndex: 0, explanation: 'cheaper than = ถูกกว่า (blue bag = กระเป๋าสีฟ้า)', vocab: { en: 'Cheaper than', th: 'ถูกกว่า' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "เขาสูงที่สุดในห้องเรียน"', audioText: 'He is the tallest in class.', words: ['tallest', 'in', 'He', 'the', 'is', 'class.'], answer: ['He', 'is', 'the', 'tallest', 'in', 'class.'], explanation: 'การเปรียบเทียบขั้นสูงสุด (Superlative) ต้องมี "the" นำหน้าเสมอ -> the tallest', vocab: { en: 'The tallest', th: 'สูงที่สุด' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ภาษาอังกฤษง่ายกว่าที่ฉันคิด"', audioText: 'English is easier than I thought.', words: ['than', 'easier', 'is', 'thought.', 'English', 'I'], answer: ['English', 'is', 'easier', 'than', 'I', 'thought.'], explanation: 'easy เมื่อทำเป็นขั้นกว่าให้เปลี่ยน y เป็น i แล้วเติม -er -> easier than', vocab: { en: 'Easier than I thought', th: 'ง่ายกว่าที่ฉันคิด' } }
          ]
        },
        {
          id: 'u3-l3', title: 'สำนวนเด็ดเพื่อการท่องเที่ยวและทำงาน', desc: 'สำนวนภาษาอังกฤษธรรมชาติที่ใช้ได้จริงกับเจ้าของภาษา', icon: '✈️', completionBonus: 60,
          questions: [
            { type: 'choice', promptTh: 'สำนวน "Piece of cake" หมายความว่าอย่างไร?', audioText: 'It is a piece of cake.', options: ['เรื่องง่ายมาก (หมูๆ)', 'เรื่องยากจนทำไม่ได้', 'อยากกินขนมเค้ก', 'ถึงเวลาพักผ่อน'], correctIndex: 0, explanation: '"A piece of cake!" เป็นสำนวนที่แปลว่า เรื่องง่ายมาก เหมือนปอกกล้วยเข้าปาก', vocab: { en: 'A piece of cake', th: 'เรื่องง่ายมาก (หมูๆ)' } },
            { type: 'listening', promptTh: 'ฟังเสียงแล้วเลือกประโยคที่ได้ยิน', audioText: 'Long time no see! How have you been?', options: ['Long time no see! How have you been?', 'See you soon! Where are you going?', 'Nice to meet you! What do you do?', 'Take care of yourself! Good luck!'], correctIndex: 0, explanation: '"Long time no see! How have you been?" ใช้ทักทายเมื่อไม่ได้เจอกันนานและถามสารทุกข์สุกดิบ', vocab: { en: 'How have you been?', th: 'ช่วงนี้เป็นยังไงบ้าง?' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ขอให้โชคดีกับการสอบนะ!"', audioText: 'Good luck with your exam!', words: ['your', 'with', 'luck', 'Good', 'exam!'], answer: ['Good', 'luck', 'with', 'your', 'exam!'], explanation: 'ใช้ "Good luck with + สิ่งที่จะทำ" เพื่ออวยพรให้ประสบความสำเร็จ', vocab: { en: 'Good luck with ...', th: 'ขอให้โชคดีกับ ...' } },
            { type: 'choice', promptTh: 'หากเพื่อนพูดว่า "I am sorry I am late." เราจะตอบว่า "ไม่เป็นไรเลย" ด้วยสำนวนใด?', audioText: 'Never mind.', options: ['Never mind.', 'Good job.', 'Break a leg.', 'By the way.'], correctIndex: 0, explanation: '"Never mind." หรือ "No problem." แปลว่า ไม่เป็นไรเลย', vocab: { en: 'Never mind', th: 'ไม่เป็นไรเลย' } },
            { type: 'builder', promptTh: 'เรียงประโยค: "ไม่ได้เจอกันนานเลยนะ"', audioText: 'Long time no see!', words: ['no', 'time', 'see!', 'Long'], answer: ['Long', 'time', 'no', 'see!'], explanation: '"Long time no see!" เป็นสำนวนฮิตติดปากเวลาเจอเพื่อนที่ไม่ได้พบกันนาน', vocab: { en: 'Long time no see!', th: 'ไม่ได้เจอกันนานเลยนะ!' } }
          ]
        }
      ]
    }
  ];

  const ALL_LESSONS = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unitNumber: u.number, unitTitle: u.title })));
  const LESSON_ORDER = ALL_LESSONS.map(l => l.id);

  const DAILY_QUESTS = [
    { id: 'q_lesson', icon: '📘', title: 'เรียนจบบทเรียน 1 บทวันนี้', statKey: 'lessonsToday', target: 1, reward: 30 },
    { id: 'q_correct', icon: '🎯', title: 'ตอบคำถามถูก 5 ข้อวันนี้', statKey: 'correctToday', target: 5, reward: 40 },
    { id: 'q_xp', icon: '⚡', title: 'สะสมครบ 50 XP วันนี้', statKey: 'xpToday', target: 50, reward: 50 }
  ];

  const LEVELS = [
    { level: 1, minXp: 0, title: 'มือใหม่หัดพูด (Beginner)' },
    { level: 2, minXp: 100, title: 'ผู้เริ่มต้นมั่นใจ (Elementary)' },
    { level: 3, minXp: 250, title: 'นักสื่อสารคล่องแคล่ว (Pre-Intermediate)' },
    { level: 4, minXp: 450, title: 'ผู้เชี่ยวชาญภาษา (Intermediate)' },
    { level: 5, minXp: 700, title: 'ปรมาจารย์ภาษาอังกฤษ (Master)' }
  ];

  const DEFAULT_STATE = {
    hasCompletedPlacement: false,
    placementScore: 0,
    xp: 0,
    streak: 1,
    lastActiveDate: null,
    completedLessons: [],
    mistakeVocabKeys: [],
    soundEnabled: true,
    dailyStats: { date: null, lessonsToday: 0, correctToday: 0, xpToday: 0, claimedQuests: [] }
  };

  let state = loadState();
  let placementIndex = 0, placementScore = 0, placementAnswered = false;
  let activeLesson = null, lessonQuestionIndex = 0, lessonCorrectCount = 0, lessonAnswered = false;
  let selectedChoiceIdx = null, builtWords = [];
  let activeDashTab = 'map', vocabFilter = 'all', vocabSearch = '';

  const $ = id => document.getElementById(id);
  const el = {
    headerStats: $('header-stats'), statLevel: $('stat-level'), statXp: $('stat-xp'), statStreak: $('stat-streak'),
    btnSound: $('btn-sound'), iconSoundOn: $('icon-sound-on'), iconSoundOff: $('icon-sound-off'),
    btnHelp: $('btn-help'), btnReset: $('btn-reset'),
    viewPlacement: $('view-placement'), placementIntro: $('placement-intro'),
    btnStartPlacement: $('btn-start-placement'), btnSkipPlacementIntro: $('btn-skip-placement-intro'),
    placementQuiz: $('placement-quiz'), placementDifficultyBadge: $('placement-difficulty-badge'),
    placementProgressText: $('placement-progress-text'), placementProgressBar: $('placement-progress-bar'),
    placementQuestionText: $('placement-question-text'), placementQuestionSub: $('placement-question-sub'),
    placementOptions: $('placement-options'), placementFeedback: $('placement-feedback'),
    btnSkipPlacementQuiz: $('btn-skip-placement-quiz'), btnPlacementNext: $('btn-placement-next'),
    viewPlacementResult: $('view-placement-result'), resultEmoji: $('result-emoji'),
    resultTitle: $('result-title'), resultDesc: $('result-desc'),
    resultScoreBadge: $('result-score-badge'), resultXpBadge: $('result-xp-badge'), btnGoDashboard: $('btn-go-dashboard'),
    viewDashboard: $('view-dashboard'), dashLevelBadge: $('dash-level-badge'), dashRankTitle: $('dash-rank-title'),
    dashXpText: $('dash-xp-text'), dashXpBar: $('dash-xp-bar'), dashNextLevelText: $('dash-next-level-text'),
    dashStreakCount: $('dash-streak-count'), dashCompletedCount: $('dash-completed-count'),
    dashCompleteBanner: $('dash-complete-banner'), lessonMapContainer: $('lesson-map-container'),
    dailyQuestsContainer: $('daily-quests-container'), dailyQuestsDate: $('daily-quests-date'),
    tabBtnMap: $('tab-btn-map'), tabBtnVocab: $('tab-btn-vocab'), vocabCountBadge: $('vocab-count-badge'),
    dashPanelMap: $('dash-panel-map'), dashPanelVocab: $('dash-panel-vocab'),
    vocabSearchInput: $('vocab-search-input'), vocabFilterAll: $('vocab-filter-all'),
    vocabFilterCompleted: $('vocab-filter-completed'), vocabFilterMistakes: $('vocab-filter-mistakes'),
    vocabEmptyState: $('vocab-empty-state'), vocabListContainer: $('vocab-list-container'),
    viewLesson: $('view-lesson'), btnExitLesson: $('btn-exit-lesson'), lessonTitleHeader: $('lesson-title-header'),
    lessonProgressBar: $('lesson-progress-bar'), lessonProgressText: $('lesson-progress-text'),
    lessonCorrectLive: $('lesson-correct-live'), lessonQuizCard: $('lesson-quiz-card'),
    lessonTypeBadge: $('lesson-type-badge'), lessonQStepBadge: $('lesson-q-step-badge'), lessonPromptTh: $('lesson-prompt-th'),
    lessonListeningBox: $('lesson-listening-box'), btnSpeakNormal: $('btn-speak-normal'), btnSpeakSlow: $('btn-speak-slow'),
    listeningWave: $('listening-wave'), listeningStatusText: $('listening-status-text'),
    listeningFallbackBox: $('listening-fallback-box'), listeningErrorMsg: $('listening-error-msg'),
    listeningTranscriptText: $('listening-transcript-text'), listeningManualHelp: $('listening-manual-help'),
    btnShowTranscript: $('btn-show-transcript'),
    lessonAudioMini: $('lesson-audio-mini'), btnSpeakMini: $('btn-speak-mini'),
    lessonInteractionArea: $('lesson-interaction-area'), lessonFeedbackBox: $('lesson-feedback-box'),
    feedbackIcon: $('feedback-icon'), feedbackTitle: $('feedback-title'),
    feedbackCorrectAnswer: $('feedback-correct-answer'), feedbackExplanation: $('feedback-explanation'),
    btnLessonCheck: $('btn-lesson-check'), btnLessonNext: $('btn-lesson-next'),
    lessonCompleteCard: $('lesson-complete-card'), completeXpEarned: $('complete-xp-earned'),
    completeAccuracy: $('complete-accuracy'), completeStreak: $('complete-streak'),
    completeXpBreakdown: $('complete-xp-breakdown'), btnBackToMap: $('btn-back-to-map'),
    modalHelp: $('modal-help'), btnCloseHelp: $('btn-close-help'), btnOkHelp: $('btn-ok-help'),
    modalReset: $('modal-reset'), btnCancelReset: $('btn-cancel-reset'), btnConfirmReset: $('btn-confirm-reset'),
    toast: $('toast-notification'), toastMessage: $('toast-message')
  };

  function getDateStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        dailyStats: { ...DEFAULT_STATE.dailyStats, ...(parsed.dailyStats || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function ensureDailyState() {
    const today = getDateStr(0);
    if (!state.dailyStats || state.dailyStats.date !== today) {
      state.dailyStats = { date: today, lessonsToday: 0, correctToday: 0, xpToday: 0, claimedQuests: [] };
      saveState();
    }
  }

  function updateStreakOnActivity() {
    const today = getDateStr(0), yesterday = getDateStr(-1);
    if (!state.lastActiveDate) state.streak = 1;
    else if (state.lastActiveDate === today) state.streak = Math.max(1, state.streak);
    else if (state.lastActiveDate === yesterday) state.streak += 1;
    else state.streak = 1;
    state.lastActiveDate = today;
  }

  function getLevelInfo(xp) {
    let current = LEVELS[0], next = LEVELS[1] || null;
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) { current = LEVELS[i]; next = LEVELS[i + 1] || null; }
    }
    return { current, next };
  }

  function showToast(msg) {
    el.toastMessage.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.add('hidden'), 2600);
  }

  function triggerCardAnimation(cardEl, className) {
    if (!cardEl) return;
    cardEl.classList.remove('anim-bounce-correct', 'anim-shake-wrong');
    void cardEl.offsetWidth;
    cardEl.classList.add(className);
  }

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!playSound._ctx) playSound._ctx = new AudioCtx();
      const ctx = playSound._ctx;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      if (type === 'correct') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.14, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now); osc.stop(now + 0.28);
      } else if (type === 'wrong') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
        gain.gain.setValueAtTime(0.14, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.22);
      } else if (type === 'win') {
        osc.type = 'sine';
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.1));
        gain.gain.setValueAtTime(0.15, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.start(now); osc.stop(now + 0.55);
      }
    } catch {}
  }

  function isSpeechSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }

  function stopSpeech() {
    try { if (isSpeechSupported()) window.speechSynthesis.cancel(); } catch {}
    setListeningPlayingUI(false);
  }

  function setListeningPlayingUI(isPlaying) {
    el.listeningWave.classList.toggle('hidden', !isPlaying);
    el.listeningWave.classList.toggle('flex', isPlaying);
    el.listeningStatusText.textContent = isPlaying ? 'กำลังเล่นเสียงภาษาอังกฤษ...' : 'กดปุ่มลำโพงเพื่อฟังซ้ำได้ตลอด';
  }

  function triggerListeningFallback(text, reasonMsg) {
    setListeningPlayingUI(false);
    el.listeningErrorMsg.textContent = reasonMsg;
    el.listeningTranscriptText.textContent = text;
    el.listeningFallbackBox.classList.remove('hidden');
    el.listeningManualHelp.classList.add('hidden');
  }

  function speakEnglishSafe(text, rate = 0.9, isListeningQuestion = false) {
    if (!text) return;
    if (!isSpeechSupported()) {
      if (isListeningQuestion) triggerListeningFallback(text, '⚠️ เบราว์เซอร์นี้ไม่รองรับเสียง Web Speech API — แสดงข้อความเสียงแทน');
      else showToast('เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียงอัตโนมัติ');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new window.SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const enVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (enVoice) utter.voice = enVoice;

      let safetyTimer = null;
      utter.onstart = () => { if (isListeningQuestion) setListeningPlayingUI(true); };
      utter.onend = () => { clearTimeout(safetyTimer); if (isListeningQuestion) setListeningPlayingUI(false); };
      utter.onerror = () => {
        clearTimeout(safetyTimer);
        if (isListeningQuestion) triggerListeningFallback(text, '⚠️ ไม่สามารถเล่นเสียงได้ — แสดงข้อความเสียงแทนเพื่อให้ทำต่อได้');
        else showToast('ไม่สามารถเล่นเสียงได้ในขณะนี้');
      };
      window.speechSynthesis.speak(utter);
      safetyTimer = setTimeout(() => { if (isListeningQuestion) setListeningPlayingUI(false); }, 6000);
    } catch {
      if (isListeningQuestion) triggerListeningFallback(text, '⚠️ เกิดข้อผิดพลาดในการเรียกใช้เสียง — แสดงข้อความเสียงแทน');
      else showToast('ไม่สามารถเล่นเสียงได้');
    }
  }

  function showView(viewId) {
    stopSpeech();
    [el.viewPlacement, el.viewPlacementResult, el.viewDashboard, el.viewLesson].forEach(v => v.classList.add('hidden'));
    $(viewId).classList.remove('hidden');
    const showStats = viewId === 'view-dashboard' || viewId === 'view-lesson';
    el.headerStats.classList.toggle('hidden', !showStats);
    el.headerStats.classList.toggle('flex', showStats);
    updateHeaderStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderStats() {
    const { current } = getLevelInfo(state.xp);
    el.statLevel.textContent = current.level;
    el.statXp.textContent = state.xp;
    el.statStreak.textContent = state.streak;
    el.iconSoundOn.classList.toggle('hidden', !state.soundEnabled);
    el.iconSoundOff.classList.toggle('hidden', state.soundEnabled);
  }

  // Placement Test
  function initPlacementView() {
    el.placementIntro.classList.remove('hidden');
    el.placementQuiz.classList.add('hidden');
    showView('view-placement');
  }

  function startPlacementQuiz() {
    placementIndex = 0; placementScore = 0;
    el.placementIntro.classList.add('hidden');
    el.placementQuiz.classList.remove('hidden');
    renderPlacementQuestion();
  }

  function renderPlacementQuestion() {
    placementAnswered = false;
    const q = PLACEMENT_QUESTIONS[placementIndex], total = PLACEMENT_QUESTIONS.length;
    el.placementDifficultyBadge.textContent = q.levelLabel;
    el.placementProgressText.textContent = `ข้อที่ ${placementIndex + 1} / ${total}`;
    el.placementProgressBar.style.width = `${((placementIndex + 1) / total) * 100}%`;
    el.placementQuestionText.textContent = q.question;
    el.placementQuestionSub.textContent = q.sub;
    el.placementFeedback.classList.add('hidden');
    el.btnPlacementNext.classList.add('hidden');
    el.placementOptions.innerHTML = '';

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full text-left px-5 py-3.5 rounded-2xl border-2 border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 font-medium text-slate-800 transition flex items-center gap-3 cursor-pointer';
      btn.innerHTML = `<span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">${idx + 1}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => handlePlacementAnswer(idx));
      el.placementOptions.appendChild(btn);
    });
  }

  function handlePlacementAnswer(selectedIdx) {
    if (placementAnswered) return;
    placementAnswered = true;
    const q = PLACEMENT_QUESTIONS[placementIndex], isCorrect = selectedIdx === q.correctIndex;
    if (isCorrect) { placementScore++; playSound('correct'); triggerCardAnimation(el.placementQuiz, 'anim-bounce-correct'); }
    else { playSound('wrong'); triggerCardAnimation(el.placementQuiz, 'anim-shake-wrong'); }

    el.placementOptions.querySelectorAll('button').forEach((btn, idx) => {
      btn.disabled = true;
      btn.classList.remove('hover:border-emerald-400', 'hover:bg-emerald-50/40', 'cursor-pointer');
      if (idx === q.correctIndex) {
        btn.classList.remove('border-slate-200', 'bg-white');
        btn.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900', 'font-bold');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.remove('border-slate-200', 'bg-white');
        btn.classList.add('border-rose-400', 'bg-rose-50', 'text-rose-800');
      } else btn.classList.add('opacity-60');
    });

    el.placementFeedback.classList.remove('hidden');
    el.placementFeedback.className = `rounded-2xl p-4 mb-5 text-sm feedback-pop ${isCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-rose-50 border border-rose-200 text-rose-900'}`;
    el.placementFeedback.innerHTML = isCorrect ? `<strong>✅ ถูกต้อง!</strong> ${q.explanation}` : `<strong>❌ ยังไม่ถูกนะ</strong> — ${q.explanation}`;
    el.btnPlacementNext.textContent = placementIndex < PLACEMENT_QUESTIONS.length - 1 ? 'ข้อถัดไป →' : 'ดูผลวัดระดับ →';
    el.btnPlacementNext.classList.remove('hidden');
  }

  function finishPlacement(skipped = false) {
    ensureDailyState();
    state.hasCompletedPlacement = true;
    updateStreakOnActivity();
    if (skipped) {
      state.placementScore = 0; state.completedLessons = []; state.xp = 0;
      saveState(); renderDashboard();
      showToast('เริ่มเรียนจากระดับพื้นฐาน Unit 1 ได้เลย!');
      return;
    }
    state.placementScore = placementScore;
    let res = { emoji: '🌱', title: 'ระดับเริ่มต้น (Beginner)', desc: 'คุณเหมาะกับการเริ่มต้นจาก Unit 1 เพื่อปูพื้นฐานคำศัพท์และประโยคสำคัญให้แน่นปึ้ก!', bonusXp: 20, unlockedLessons: [] };
    if (placementScore >= 4) {
      res = { emoji: '🚀', title: 'ยอดเยี่ยมมาก! (Intermediate Ready)', desc: 'พื้นฐานภาษาอังกฤษของคุณดีมาก ระบบได้ปลดล็อก Unit 1 และ Unit 2 ให้ผ่านแล้ว พร้อมลุยต่อที่ Unit 3 ทันที!', bonusXp: 250, unlockedLessons: ['u1-l1', 'u1-l2', 'u1-l3', 'u2-l1', 'u2-l2', 'u2-l3'] };
    } else if (placementScore >= 2) {
      res = { emoji: '⭐', title: 'ดีมาก! (Elementary)', desc: 'คุณมีพื้นฐานคำศัพท์เบื้องต้นแล้ว ระบบได้ปลดล็อก Unit 1 ให้ผ่านเรียบร้อย สามารถเริ่มเรียน Unit 2 ได้เลย!', bonusXp: 100, unlockedLessons: ['u1-l1', 'u1-l2', 'u1-l3'] };
    }
    state.completedLessons = res.unlockedLessons;
    state.xp = res.bonusXp;
    saveState(); playSound('win');
    el.resultEmoji.textContent = res.emoji; el.resultTitle.textContent = res.title; el.resultDesc.textContent = res.desc;
    el.resultScoreBadge.querySelector('.text-xl').textContent = `${placementScore} / 5`;
    el.resultXpBadge.querySelector('.text-xl').textContent = `+${res.bonusXp} XP`;
    showView('view-placement-result');
  }

  // Dashboard, Daily Quests & Vocab Bank
  function getCollectedVocabItems() {
    const items = [];
    const mistakeSet = new Set(state.mistakeVocabKeys || []);
    const completedSet = new Set(state.completedLessons || []);
    ALL_LESSONS.forEach(lesson => {
      const lessonDone = completedSet.has(lesson.id);
      lesson.questions.forEach((q, qIdx) => {
        const key = `${lesson.id}-${qIdx}`;
        const isMistake = mistakeSet.has(key);
        if ((lessonDone || isMistake) && q.vocab) {
          items.push({ key, en: q.vocab.en, th: q.vocab.th, lessonTitle: `บทที่ ${lesson.unitNumber}: ${lesson.title}`, fromCompleted: lessonDone, fromMistake: isMistake });
        }
      });
    });
    return items;
  }

  function renderDashboard() {
    ensureDailyState();
    const { current, next } = getLevelInfo(state.xp);
    el.dashLevelBadge.textContent = `Level ${current.level}`;
    el.dashRankTitle.textContent = current.title;
    el.dashXpText.textContent = `${state.xp} XP`;
    if (next) {
      const pct = Math.min(100, Math.max(0, Math.round(((state.xp - current.minXp) / (next.minXp - current.minXp)) * 100)));
      el.dashXpBar.style.width = `${pct}%`;
      el.dashNextLevelText.textContent = `อีก ${next.minXp - state.xp} XP เพื่อขึ้น Level ${next.level}`;
    } else {
      el.dashXpBar.style.width = '100%';
      el.dashNextLevelText.textContent = 'ถึงระดับสูงสุดใน v1.0 แล้ว!';
    }
    el.dashStreakCount.textContent = state.streak;
    el.dashCompletedCount.textContent = state.completedLessons.length;
    el.dashCompleteBanner.classList.toggle('hidden', state.completedLessons.length !== LESSON_ORDER.length);
    el.vocabCountBadge.textContent = getCollectedVocabItems().length;

    renderDailyQuests();
    renderLessonMap();
    renderVocabBank();
    switchDashboardTab(activeDashTab);
    showView('view-dashboard');
  }

  function renderDailyQuests() {
    ensureDailyState();
    el.dailyQuestsDate.textContent = `ประจำวันที่ ${state.dailyStats.date}`;
    el.dailyQuestsContainer.innerHTML = '';

    DAILY_QUESTS.forEach(q => {
      const currentVal = Math.min(q.target, state.dailyStats[q.statKey] || 0);
      const pct = Math.round((currentVal / q.target) * 100);
      const isDone = currentVal >= q.target;
      const isClaimed = state.dailyStats.claimedQuests.includes(q.id);

      const card = document.createElement('div');
      card.className = `rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
        isClaimed ? 'bg-emerald-50/60 border-emerald-200' : isDone ? 'bg-amber-50/80 border-amber-300 shadow-xs' : 'bg-slate-50 border-slate-200'
      }`;
      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <span class="text-xl leading-none">${q.icon}</span>
              <span class="font-bold text-xs sm:text-sm text-slate-900 leading-snug">${q.title}</span>
            </div>
            <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">+${q.reward} XP</span>
          </div>
          <div class="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
            <span>ความคืบหน้า</span><span>${currentVal} / ${q.target}</span>
          </div>
          <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500 ${isClaimed || isDone ? 'bg-gradient-to-r from-emerald-400 to-amber-400' : 'bg-sky-500'}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      if (isClaimed) {
        actionBtn.disabled = true;
        actionBtn.className = 'w-full py-2 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs cursor-default';
        actionBtn.textContent = '✓ รับโบนัสแล้ว';
      } else if (isDone) {
        actionBtn.className = 'w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-xs cursor-pointer transition quest-claim-pulse shadow-sm';
        actionBtn.textContent = `🎁 กดรับโบนัส +${q.reward} XP`;
        actionBtn.addEventListener('click', () => claimDailyQuest(q));
      } else {
        actionBtn.disabled = true;
        actionBtn.className = 'w-full py-2 rounded-xl bg-slate-200/80 text-slate-500 font-semibold text-xs cursor-default';
        actionBtn.textContent = `ดำเนินการอยู่ (${pct}%)`;
      }
      card.appendChild(actionBtn);
      el.dailyQuestsContainer.appendChild(card);
    });
  }

  function claimDailyQuest(quest) {
    ensureDailyState();
    const val = state.dailyStats[quest.statKey] || 0;
    if (val < quest.target || state.dailyStats.claimedQuests.includes(quest.id)) return;
    state.dailyStats.claimedQuests.push(quest.id);
    state.xp += quest.reward;
    updateStreakOnActivity();
    saveState(); playSound('win');
    showToast(`🎉 ทำภารกิจสำเร็จ! ได้รับโบนัส +${quest.reward} XP`);
    renderDashboard();
  }

  function switchDashboardTab(tab) {
    activeDashTab = tab;
    const isMap = tab === 'map';
    el.dashPanelMap.classList.toggle('hidden', !isMap);
    el.dashPanelVocab.classList.toggle('hidden', isMap);
    el.tabBtnMap.className = `flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${isMap ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`;
    el.tabBtnVocab.className = `flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer ${!isMap ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`;
    el.vocabCountBadge.className = `px-2 py-0.5 rounded-full text-[11px] font-extrabold ${!isMap ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`;
  }

  function renderVocabBank() {
    const allItems = getCollectedVocabItems();
    el.vocabCountBadge.textContent = allItems.length;
    const query = vocabSearch.trim().toLowerCase();
    const filtered = allItems.filter(item => {
      if (vocabFilter === 'completed' && !item.fromCompleted) return false;
      if (vocabFilter === 'mistakes' && !item.fromMistake) return false;
      if (query && !item.en.toLowerCase().includes(query) && !item.th.toLowerCase().includes(query)) return false;
      return true;
    });

    [
      { btn: el.vocabFilterAll, key: 'all' },
      { btn: el.vocabFilterCompleted, key: 'completed' },
      { btn: el.vocabFilterMistakes, key: 'mistakes' }
    ].forEach(f => {
      const active = f.key === vocabFilter;
      f.btn.className = `vocab-filter-btn px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${active ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`;
    });

    el.vocabListContainer.innerHTML = '';
    if (filtered.length === 0) { el.vocabEmptyState.classList.remove('hidden'); return; }
    el.vocabEmptyState.classList.add('hidden');

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-indigo-200 p-4 flex items-center justify-between gap-3 transition shadow-2xs';
      const badges = [];
      if (item.fromCompleted) badges.push('<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">✓ จบบทเรียน</span>');
      if (item.fromMistake) badges.push('<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">⚠ เคยตอบผิด</span>');

      const left = document.createElement('div');
      left.className = 'min-w-0 flex-1';
      left.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5 mb-1">${badges.join('')}</div>
        <div class="font-extrabold text-slate-900 text-sm sm:text-base break-words">${item.en}</div>
        <div class="text-xs sm:text-sm text-slate-600 mt-0.5">${item.th}</div>
        <div class="text-[11px] text-slate-400 mt-1 truncate">${item.lessonTitle}</div>
      `;

      const speakBtn = document.createElement('button');
      speakBtn.type = 'button'; speakBtn.title = 'กดฟังเสียงอ่าน';
      speakBtn.className = 'w-11 h-11 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center text-lg shrink-0 btn-3d-sky transition cursor-pointer';
      speakBtn.textContent = '🔊';
      speakBtn.addEventListener('click', () => speakEnglishSafe(item.en, 0.88, false));

      card.appendChild(left); card.appendChild(speakBtn);
      el.vocabListContainer.appendChild(card);
    });
  }

  function renderLessonMap() {
    const currentActiveId = LESSON_ORDER.find(id => !state.completedLessons.includes(id)) || null;
    el.lessonMapContainer.innerHTML = '';
    const unitHeaders = { emerald: 'from-emerald-500 to-teal-600', sky: 'from-sky-500 to-blue-600', violet: 'from-violet-500 to-purple-600' };

    UNITS.forEach(unit => {
      const completedInUnit = unit.lessons.filter(l => state.completedLessons.includes(l.id)).length;
      const unitCard = document.createElement('div');
      unitCard.className = 'bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden';
      unitCard.innerHTML = `
        <div class="bg-gradient-to-r ${unitHeaders[unit.themeColor]} text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 class="font-extrabold text-lg sm:text-xl">${unit.title}</h3>
            <p class="text-xs sm:text-sm text-white/90">${unit.subtitle}</p>
          </div>
          <div class="self-start sm:self-center bg-white/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold shrink-0">ผ่านแล้ว ${completedInUnit} / ${unit.lessons.length}</div>
        </div>
      `;

      const body = document.createElement('div');
      body.className = 'p-5 sm:p-8 flex flex-col items-center';

      unit.lessons.forEach((lesson, idx) => {
        const isCompleted = state.completedLessons.includes(lesson.id);
        const isCurrent = lesson.id === currentActiveId;
        const isLocked = !isCompleted && !isCurrent;
        const offsetClass = idx === 1 ? 'sm:translate-x-10' : idx === 2 ? 'sm:-translate-x-10' : '';

        const row = document.createElement('div');
        row.className = `flex flex-col items-center w-full max-w-md transition-transform ${offsetClass}`;

        const nodeBtnClass = isCompleted
          ? 'bg-gradient-to-br from-emerald-400 via-emerald-500 to-amber-400 text-white border-4 border-amber-200 lesson-node-completed cursor-pointer'
          : isCurrent
          ? 'bg-gradient-to-br from-sky-400 to-sky-600 text-white border-4 border-sky-200 lesson-node-active cursor-pointer'
          : 'bg-slate-200 text-slate-400 border-4 border-slate-100 lesson-node-locked cursor-not-allowed';

        const statusBadge = isCompleted
          ? '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">✓ ผ่านแล้ว</span>'
          : isCurrent
          ? '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 animate-pulse">▶ กำลังเรียน</span>'
          : '<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">🔒 ล็อกอยู่</span>';

        const cardBorderClass = isCompleted
          ? 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50 cursor-pointer'
          : isCurrent
          ? 'border-sky-300 bg-sky-50/70 hover:bg-sky-50 ring-2 ring-sky-200 cursor-pointer'
          : 'border-slate-200 bg-slate-50 opacity-75';

        const nodeWrapper = document.createElement('div');
        nodeWrapper.className = `w-full flex items-center gap-3.5 sm:gap-4 p-3 sm:p-3.5 rounded-2xl border ${cardBorderClass} transition`;
        nodeWrapper.innerHTML = `
          <button type="button" class="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-xl sm:text-2xl shrink-0 relative ${nodeBtnClass}">
            ${isLocked ? '🔒' : lesson.icon}
            ${isCompleted ? '<span class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-400 text-slate-900 text-xs font-extrabold flex items-center justify-center border-2 border-white shadow">★</span>' : ''}
          </button>
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span class="text-xs font-bold text-slate-400">บทที่ ${unit.number}.${idx + 1}</span>${statusBadge}
            </div>
            <h4 class="font-bold text-slate-900 text-sm sm:text-base truncate">${lesson.title}</h4>
            <p class="text-xs text-slate-500 line-clamp-1">${lesson.desc}</p>
          </div>
          <div class="shrink-0 hidden sm:block">
            ${isCurrent ? '<span class="px-3 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-bold shadow">เริ่มเรียน (5 ข้อ)</span>' : isCompleted ? '<span class="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-emerald-700 text-xs font-bold">ทบทวน</span>' : ''}
          </div>
        `;

        nodeWrapper.addEventListener('click', () => {
          if (isLocked) { showToast('กรุณาเรียนบทเรียนก่อนหน้าให้ผ่านเพื่อปลดล็อกบทนี้'); playSound('wrong'); return; }
          startLesson(lesson.id);
        });

        row.appendChild(nodeWrapper);
        body.appendChild(row);
        if (idx < unit.lessons.length - 1) {
          const connector = document.createElement('div');
          connector.className = `lesson-connector ${isCompleted ? 'lesson-connector-done' : ''}`;
          body.appendChild(connector);
        }
      });

      unitCard.appendChild(body);
      el.lessonMapContainer.appendChild(unitCard);
    });
  }

  // Interactive Lesson Player
  function startLesson(lessonId) {
    activeLesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!activeLesson) return;
    lessonQuestionIndex = 0; lessonCorrectCount = 0;
    el.lessonCorrectLive.textContent = '0';
    el.lessonQuizCard.classList.remove('hidden', 'anim-bounce-correct', 'anim-shake-wrong');
    el.lessonCompleteCard.classList.add('hidden');
    el.lessonTitleHeader.textContent = `บทที่ ${activeLesson.unitNumber}: ${activeLesson.title}`;
    showView('view-lesson');
    renderLessonQuestion();
  }

  function updateLessonProgressUI() {
    const total = activeLesson.questions.length;
    const pct = Math.round(((lessonQuestionIndex + (lessonAnswered ? 1 : 0)) / total) * 100);
    el.lessonProgressBar.style.width = `${pct}%`;
    el.lessonProgressText.textContent = `ข้อที่ ${lessonQuestionIndex + 1} / ${total}`;
    el.lessonQStepBadge.textContent = `${lessonQuestionIndex + 1} จาก ${total}`;
    el.lessonCorrectLive.textContent = String(lessonCorrectCount);
  }

  function renderLessonQuestion() {
    stopSpeech();
    lessonAnswered = false; selectedChoiceIdx = null; builtWords = [];
    el.lessonQuizCard.classList.remove('anim-bounce-correct', 'anim-shake-wrong');

    const q = activeLesson.questions[lessonQuestionIndex];
    updateLessonProgressUI();

    el.lessonPromptTh.textContent = q.promptTh;
    el.lessonFeedbackBox.classList.add('hidden');
    el.btnLessonNext.classList.add('hidden');
    el.btnLessonCheck.classList.remove('hidden');
    el.btnLessonCheck.disabled = true;
    el.btnLessonCheck.classList.add('opacity-50');
    el.lessonInteractionArea.innerHTML = '';

    el.lessonListeningBox.classList.add('hidden');
    el.lessonAudioMini.classList.add('hidden');
    el.lessonAudioMini.classList.remove('flex');
    el.listeningFallbackBox.classList.add('hidden');
    el.listeningManualHelp.classList.remove('hidden');

    if (q.type === 'choice') {
      el.lessonTypeBadge.className = 'inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-700';
      el.lessonTypeBadge.textContent = '📝 Multiple Choice • เลือกคำตอบ';
      setupMiniAudio(q.audioText);
      renderChoiceInteraction(q);
    } else if (q.type === 'builder') {
      el.lessonTypeBadge.className = 'inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800';
      el.lessonTypeBadge.textContent = '🧩 Sentence Builder • เรียงคำเป็นประโยค';
      setupMiniAudio(q.audioText);
      renderBuilderInteraction(q);
    } else if (q.type === 'listening') {
      el.lessonTypeBadge.className = 'inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-sky-100 text-sky-700';
      el.lessonTypeBadge.textContent = '🎧 Listening • ฟังเสียงแล้วเลือกคำตอบ';
      setupListeningAudio(q.audioText);
      renderChoiceInteraction(q);
    }
  }

  function setupMiniAudio(audioText) {
    if (!audioText) return;
    el.lessonAudioMini.classList.remove('hidden');
    el.lessonAudioMini.classList.add('flex');
    el.btnSpeakMini.onclick = () => speakEnglishSafe(audioText, 0.9, false);
  }

  function setupListeningAudio(audioText) {
    el.lessonListeningBox.classList.remove('hidden');
    setListeningPlayingUI(false);
    if (!isSpeechSupported()) {
      triggerListeningFallback(audioText, '⚠️ เบราว์เซอร์นี้ไม่รองรับ Web Speech API — แสดงข้อความเสียงแทนเพื่อให้ทำโจทย์ต่อได้');
    } else {
      el.listeningStatusText.textContent = 'กดปุ่มลำโพงเพื่อฟังประโยคภาษาอังกฤษ';
    }
    el.btnSpeakNormal.onclick = () => speakEnglishSafe(audioText, 0.9, true);
    el.btnSpeakSlow.onclick = () => speakEnglishSafe(audioText, 0.65, true);
    el.btnShowTranscript.onclick = () => triggerListeningFallback(audioText, '💡 ตัวช่วยข้อความเสียง (Transcript):');
  }

  function renderChoiceInteraction(q) {
    const list = document.createElement('div');
    list.className = 'space-y-3';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn w-full text-left px-4 sm:px-5 py-3.5 rounded-2xl border-2 border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/30 font-medium text-sm sm:text-base text-slate-800 transition flex items-center gap-3 cursor-pointer';
      btn.innerHTML = `<span class="choice-num w-7 h-7 rounded-lg bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">${idx + 1}</span><span class="flex-1">${opt}</span>`;
      btn.addEventListener('click', () => {
        if (lessonAnswered) return;
        selectedChoiceIdx = idx;
        list.querySelectorAll('.choice-btn').forEach((b, bIdx) => {
          const num = b.querySelector('.choice-num');
          const active = bIdx === idx;
          b.classList.toggle('border-slate-200', !active); b.classList.toggle('bg-white', !active);
          b.classList.toggle('border-sky-500', active); b.classList.toggle('bg-sky-50', active);
          b.classList.toggle('text-sky-900', active); b.classList.toggle('font-bold', active);
          num.classList.toggle('bg-slate-100', !active); num.classList.toggle('text-slate-600', !active);
          num.classList.toggle('bg-sky-500', active); num.classList.toggle('text-white', active);
        });
        el.btnLessonCheck.disabled = false;
        el.btnLessonCheck.classList.remove('opacity-50');
      });
      list.appendChild(btn);
    });
    el.lessonInteractionArea.appendChild(list);
  }

  function renderBuilderInteraction(q) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = '<div class="text-xs font-semibold text-slate-500 mb-2">ประโยคของคุณ (แตะคำที่เลือกแล้วเพื่อนำออก):</div>';
    const answerZone = document.createElement('div');
    answerZone.id = 'builder-answer-zone';
    answerZone.className = 'min-h-[68px] p-3.5 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-wrap items-center gap-2 mb-5 transition-colors';
    const poolZone = document.createElement('div');
    poolZone.className = 'flex flex-wrap items-center justify-center gap-2.5';
    wrapper.appendChild(answerZone); wrapper.appendChild(poolZone);
    el.lessonInteractionArea.appendChild(wrapper);

    function refreshBuilder() {
      answerZone.innerHTML = ''; poolZone.innerHTML = '';
      if (builtWords.length === 0) {
        answerZone.innerHTML = '<span class="text-xs text-slate-400 mx-auto">แตะคำศัพท์ด้านล่างเพื่อนำมาเรียงต่อกันที่นี่</span>';
      } else {
        builtWords.forEach((wordIdx, pos) => {
          const tile = document.createElement('button');
          tile.type = 'button';
          tile.className = 'word-tile px-3.5 sm:px-4 py-2 rounded-xl bg-sky-50 border-2 border-sky-300 hover:border-rose-300 text-sky-900 font-bold text-sm cursor-pointer';
          tile.textContent = q.words[wordIdx];
          tile.addEventListener('click', () => { if (!lessonAnswered) { builtWords.splice(pos, 1); refreshBuilder(); } });
          answerZone.appendChild(tile);
        });
      }
      q.words.forEach((word, wordIdx) => {
        const isUsed = builtWords.includes(wordIdx);
        const tile = document.createElement('button');
        tile.type = 'button'; tile.textContent = word;
        if (isUsed) {
          tile.className = 'px-3.5 sm:px-4 py-2 rounded-xl bg-slate-100 border-2 border-slate-200 text-transparent select-none font-bold text-sm cursor-default';
          tile.disabled = true;
        } else {
          tile.className = 'word-tile px-3.5 sm:px-4 py-2 rounded-xl bg-white border-2 border-slate-200 hover:border-sky-400 text-slate-800 font-bold text-sm cursor-pointer';
          tile.addEventListener('click', () => { if (!lessonAnswered) { builtWords.push(wordIdx); refreshBuilder(); } });
        }
        poolZone.appendChild(tile);
      });
      const ready = builtWords.length === q.words.length;
      el.btnLessonCheck.disabled = !ready;
      el.btnLessonCheck.classList.toggle('opacity-50', !ready);
    }
    refreshBuilder();
  }

  function checkLessonAnswer() {
    if (lessonAnswered) return;
    ensureDailyState();
    const q = activeLesson.questions[lessonQuestionIndex];
    let isCorrect = false, correctDisplay = '';

    if (q.type === 'choice' || q.type === 'listening') {
      if (selectedChoiceIdx === null) return;
      isCorrect = selectedChoiceIdx === q.correctIndex;
      correctDisplay = q.options[q.correctIndex];
      el.lessonInteractionArea.querySelectorAll('.choice-btn').forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('cursor-pointer', 'hover:border-sky-400', 'hover:bg-sky-50/30');
        const num = btn.querySelector('.choice-num');
        if (idx === q.correctIndex) {
          btn.className = 'choice-btn w-full text-left px-4 sm:px-5 py-3.5 rounded-2xl border-2 border-emerald-500 bg-emerald-50 font-bold text-sm sm:text-base text-emerald-900 flex items-center gap-3';
          num.className = 'choice-num w-7 h-7 rounded-lg bg-emerald-500 text-white font-bold text-xs flex items-center justify-center shrink-0';
          num.textContent = '✓';
        } else if (idx === selectedChoiceIdx && !isCorrect) {
          btn.className = 'choice-btn w-full text-left px-4 sm:px-5 py-3.5 rounded-2xl border-2 border-rose-400 bg-rose-50 font-bold text-sm sm:text-base text-rose-900 flex items-center gap-3';
          num.className = 'choice-num w-7 h-7 rounded-lg bg-rose-500 text-white font-bold text-xs flex items-center justify-center shrink-0';
          num.textContent = '✕';
        } else btn.classList.add('opacity-55');
      });
    } else if (q.type === 'builder') {
      const userSentence = builtWords.map(idx => q.words[idx]).join(' ');
      correctDisplay = q.answer.join(' ');
      isCorrect = userSentence === correctDisplay;
      const answerZone = $('builder-answer-zone');
      if (answerZone) {
        answerZone.classList.remove('border-slate-300', 'bg-slate-50', 'border-dashed');
        answerZone.classList.add(isCorrect ? 'border-emerald-500' : 'border-rose-400', isCorrect ? 'bg-emerald-50' : 'bg-rose-50');
      }
      el.lessonInteractionArea.querySelectorAll('button').forEach(b => { b.disabled = true; b.classList.remove('cursor-pointer'); });
    }

    lessonAnswered = true;
    if (isCorrect) {
      lessonCorrectCount++;
      state.dailyStats.correctToday = (state.dailyStats.correctToday || 0) + 1;
      saveState(); playSound('correct');
      triggerCardAnimation(el.lessonQuizCard, 'anim-bounce-correct');
    } else {
      const vocabKey = `${activeLesson.id}-${lessonQuestionIndex}`;
      if (!state.mistakeVocabKeys.includes(vocabKey)) {
        state.mistakeVocabKeys.push(vocabKey);
        saveState();
      }
      playSound('wrong');
      triggerCardAnimation(el.lessonQuizCard, 'anim-shake-wrong');
    }

    updateLessonProgressUI();

    el.lessonFeedbackBox.classList.remove('hidden');
    if (isCorrect) {
      el.lessonFeedbackBox.className = 'rounded-2xl p-4 mb-5 border-2 border-emerald-400 bg-emerald-50 text-emerald-900 feedback-pop';
      el.feedbackIcon.textContent = '✅';
      el.feedbackTitle.textContent = 'ถูกต้อง! เยี่ยมมาก';
      el.feedbackCorrectAnswer.classList.add('hidden');
    } else {
      el.lessonFeedbackBox.className = 'rounded-2xl p-4 mb-5 border-2 border-rose-400 bg-rose-50 text-rose-900 feedback-pop';
      el.feedbackIcon.textContent = '❌';
      el.feedbackTitle.textContent = 'ยังไม่ถูกต้อง (บันทึกคำนี้เข้าคลังคำศัพท์แล้ว)';
      el.feedbackCorrectAnswer.textContent = `คำตอบที่ถูกต้อง: "${correctDisplay}"`;
      el.feedbackCorrectAnswer.classList.remove('hidden');
    }
    el.feedbackExplanation.textContent = q.explanation;
    el.btnLessonCheck.classList.add('hidden');
    el.btnLessonNext.textContent = lessonQuestionIndex < activeLesson.questions.length - 1 ? 'ข้อถัดไป →' : 'สรุปผลบทเรียน →';
    el.btnLessonNext.classList.remove('hidden');
  }

  function completeLesson() {
    stopSpeech();
    ensureDailyState();
    const totalQ = activeLesson.questions.length;
    const alreadyCompleted = state.completedLessons.includes(activeLesson.id);
    const answerXp = lessonCorrectCount * (alreadyCompleted ? 5 : 10);
    const bonusXp = alreadyCompleted ? 10 : activeLesson.completionBonus;
    const totalEarnedXp = answerXp + bonusXp;

    if (!alreadyCompleted) state.completedLessons.push(activeLesson.id);
    state.xp += totalEarnedXp;
    state.dailyStats.lessonsToday = (state.dailyStats.lessonsToday || 0) + 1;
    state.dailyStats.xpToday = (state.dailyStats.xpToday || 0) + totalEarnedXp;
    updateStreakOnActivity();
    saveState(); updateHeaderStats(); playSound('win');

    el.completeXpEarned.textContent = `+${totalEarnedXp}`;
    el.completeAccuracy.textContent = `${Math.round((lessonCorrectCount / totalQ) * 100)}%`;
    el.completeStreak.textContent = `🔥 ${state.streak}`;
    el.completeXpBreakdown.textContent = alreadyCompleted
      ? `โหมดทบทวน: ตอบถูก ${lessonCorrectCount}/${totalQ} ข้อ (+${answerXp} XP) + โบนัสทบทวน (+${bonusXp} XP)`
      : `ตอบถูก ${lessonCorrectCount}/${totalQ} ข้อ (+${answerXp} XP) + โบนัสผ่านบทเรียนครั้งแรก (+${bonusXp} XP)`;

    el.lessonQuizCard.classList.add('hidden');
    el.lessonCompleteCard.classList.remove('hidden');
  }

  // Events
  el.btnStartPlacement.addEventListener('click', startPlacementQuiz);
  el.btnSkipPlacementIntro.addEventListener('click', () => finishPlacement(true));
  el.btnSkipPlacementQuiz.addEventListener('click', () => finishPlacement(true));
  el.btnPlacementNext.addEventListener('click', () => {
    if (placementIndex < PLACEMENT_QUESTIONS.length - 1) { placementIndex++; renderPlacementQuestion(); }
    else finishPlacement(false);
  });
  el.btnGoDashboard.addEventListener('click', renderDashboard);
  el.btnExitLesson.addEventListener('click', () => { stopSpeech(); renderDashboard(); });
  el.btnLessonCheck.addEventListener('click', checkLessonAnswer);
  el.btnLessonNext.addEventListener('click', () => {
    if (lessonQuestionIndex < activeLesson.questions.length - 1) { lessonQuestionIndex++; renderLessonQuestion(); }
    else completeLesson();
  });
  el.btnBackToMap.addEventListener('click', renderDashboard);

  el.tabBtnMap.addEventListener('click', () => switchDashboardTab('map'));
  el.tabBtnVocab.addEventListener('click', () => { switchDashboardTab('vocab'); renderVocabBank(); });
  el.vocabFilterAll.addEventListener('click', () => { vocabFilter = 'all'; renderVocabBank(); });
  el.vocabFilterCompleted.addEventListener('click', () => { vocabFilter = 'completed'; renderVocabBank(); });
  el.vocabFilterMistakes.addEventListener('click', () => { vocabFilter = 'mistakes'; renderVocabBank(); });
  el.vocabSearchInput.addEventListener('input', e => { vocabSearch = e.target.value; renderVocabBank(); });

  el.btnSound.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState(); updateHeaderStats();
    showToast(state.soundEnabled ? 'เปิดเสียงเอฟเฟกต์แล้ว' : 'ปิดเสียงเอฟเฟกต์แล้ว');
  });

  el.btnHelp.addEventListener('click', () => el.modalHelp.classList.remove('hidden'));
  el.btnCloseHelp.addEventListener('click', () => el.modalHelp.classList.add('hidden'));
  el.btnOkHelp.addEventListener('click', () => el.modalHelp.classList.add('hidden'));
  el.modalHelp.addEventListener('click', e => { if (e.target === el.modalHelp) el.modalHelp.classList.add('hidden'); });

  el.btnReset.addEventListener('click', () => el.modalReset.classList.remove('hidden'));
  el.btnCancelReset.addEventListener('click', () => el.modalReset.classList.add('hidden'));
  el.modalReset.addEventListener('click', e => { if (e.target === el.modalReset) el.modalReset.classList.add('hidden'); });
  el.btnConfirmReset.addEventListener('click', () => {
    stopSpeech();
    localStorage.removeItem(STORAGE_KEY);
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    ensureDailyState();
    el.modalReset.classList.add('hidden');
    showToast('รีเซ็ตข้อมูลทั้งหมดเรียบร้อยแล้ว');
    initPlacementView();
  });

  ensureDailyState();
  updateHeaderStats();
  if (state.hasCompletedPlacement) renderDashboard();
  else initPlacementView();
})();