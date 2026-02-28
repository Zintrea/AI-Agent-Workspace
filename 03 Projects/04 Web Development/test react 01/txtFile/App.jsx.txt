// src/App.jsx (บนสุด)
import { useState, useEffect, useRef } from 'react';
import './App.css';

// 👇👇 ต้องมี 2 บรรทัดนี้ครับ ไม่งั้นพัง 👇👇
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function App() {
  const [phase, setPhase] = useState('intro'); 
  const [currentPart, setCurrentPart] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [fade, setFade] = useState(false);
  const [scores, setScores] = useState({ O: 0, C: 0, E: 0, A: 0, N: 0 });
  // --- โค้ดเสียงที่เพิ่มใหม่ ---
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(new Audio('https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3'));
  // --- แทรกตรงนี้ (ต่อจาก audioRef) ---
  const [userInfo, setUserInfo] = useState({ nickname: '', age: '', gender: '' });

  const goToProfile = () => {
    setPhase('profile');
    if (!isMuted) audioRef.current.play().catch(e => console.log(e));
  };

  const confirmAndStart = () => {
    if (!userInfo.nickname || !userInfo.age || !userInfo.gender) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน"); return;
    }
    setPhase('test');
    // เปลี่ยน BG เป็นรูปตอนทำข้อสอบ
    setBgImage('https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?q=80&w=2000');
  };
  // ------------------------------------
  useEffect(() => {
    audioRef.current.loop = true; audioRef.current.volume = 0.4;
    return () => audioRef.current.pause();
  }, []);

  // --- วางต่อจาก confirmAndStart ก็ได้ครับ ---

  const saveToFirebase = async (finalResult) => {
    try {
      if (!db) { console.error("Firebase db not found"); return; }
      
      // 🧬 เรียกใช้ฟังก์ชัน Signature ที่คุณให้มา
      // หมายเหตุ: finalResult.id ต้องเป็นภาษาอังกฤษ เช่น 'visionary', 'commander'
      const specialReport = finalResult.id ? getUniqueReport(finalResult.id, scores) : "-";

      await addDoc(collection(db, "quiz_results"), {
        // --- 1. ข้อมูลผู้เล่น ---
        player: {
            age: userInfo.age || "0",
            gender: userInfo.gender || "-",
            nickname: userInfo.nickname || "-"
        },

        // --- 2. ผลลัพธ์ & จุดเด่น ---
        result: finalResult.name || "Unknown",
        
        // เก็บค่าที่ได้จาก Logic ของคุณลงไป
        unique_signature: specialReport, 

        // --- 3. คะแนนดิบ ---
        scores: scores || {},
        
        timestamp: serverTimestamp()
      });
      
      console.log("✅ บันทึกข้อมูลสำเร็จ + มี Unique Signature");
    } catch (e) {
      console.error("❌ Error saving:", e);
    }
  };

  const toggleAudio = () => {
    if (isMuted) audioRef.current.play(); else audioRef.current.pause();
    setIsMuted(!isMuted);
  };
  // -------------------------

  // --- 1. ข้อมูลคำถาม ---
  const parts = [
    {
      title: "PART 1: THE MASK (เปลือกนอก)",
      desc: "ดำดิ่งสู่ชั้นแรกของจิตใจ... ถามตัวเองว่าคุณ 'วางตัว' อย่างไรต่อโลกภายนอก?",
      questions: [
        {
          text: "ในงานเลี้ยงสังสรรค์ที่มีผู้คนมากมาย พลังงานของคุณเป็นอย่างไร?",
          choices: [
            { text: "ฉันรู้สึกเหมือนถูกเติมเต็ม ยิ่งคนเยอะยิ่งมีพลัง", traits: { E: 2 } },
            { text: "ฉันสนุกช่วงแรก แต่ต้องหาเวลาปลีกตัวไปชาร์จพลังเงียบๆ", traits: { E: 1 } },
            { text: "ฉันรู้สึกเหนื่อยล้า และเฝ้ารอเวลาที่จะได้กลับบ้าน", traits: { E: -2 } }
          ]
        },
        {
          text: "เมื่อต้องแนะนำตัวหน้าชั้นหรือพูดต่อหน้าคนแปลกหน้า...",
          choices: [
            { text: "ฉันทำได้สบายมาก และชอบที่เป็นจุดสนใจ", traits: { E: 2, N: -1 } },
            { text: "ฉันทำได้ถ้าจำเป็น แต่ใจเต้นแรงและประหม่า", traits: { E: 0, N: 1 } },
            { text: "ฉันหลีกเลี่ยงทุกวิถีทาง ฉันเกลียดสายตาที่จ้องมองมา", traits: { E: -2, N: 2 } }
          ]
        },
        {
          text: "เพื่อนของคุณมักนิยามตัวคุณว่าอะไร?",
          choices: [
            { text: "ผู้สร้างสีสัน เสียงหัวเราะ และความสนุก", traits: { E: 2 } },
            { text: "ผู้ฟังที่ดี สุขุม และเข้าถึงง่าย", traits: { E: 0, A: 1 } },
            { text: "ผู้ลึกลับ เงียบขรึม และเดาใจยาก", traits: { E: -2 } }
          ]
        },
        {
          text: "หากมีความขัดแย้งเกิดขึ้นในกลุ่ม คุณจะ...",
          choices: [
            { text: "พุ่งเข้าใส่เพื่อเคลียร์ให้จบๆ ไป", traits: { E: 1, A: -1 } },
            { text: "พยายามเป็นกาวใจ ไกล่เกลี่ยให้ทุกคนพอใจ", traits: { A: 2 } },
            { text: "ถอยออกมาเงียบๆ ไม่ขอมีส่วนร่วม", traits: { E: -1, A: 0 } }
          ]
        },
        {
          text: "คำถามสุดท้ายของชั้นเปลือกนอก... ความโดดเดี่ยวสำหรับคุณคือ?",
          choices: [
            { text: "ศัตรูที่น่ากลัว ฉันขาดการติดต่อไม่ได้", traits: { E: 2, N: 1 } },
            { text: "เพื่อนเก่าที่คุ้นเคย ฉันอยู่กับมันได้สบาย", traits: { E: -2 } },
            { text: "สภาวะที่จำเป็นในบางเวลา เพื่อทบทวนตัวเอง", traits: { E: 0 } }
          ]
        }
      ]
    },
    {
      title: "PART 2: THE EYE (มุมมอง)",
      desc: "ลึกลงไปอีกนิด... คุณมองโลกใบนี้ผ่านเลนส์แบบไหน?",
      questions: [
        {
          text: "เมื่อคุณมองดูงานศิลปะนามธรรม หรือบทกวีที่ซับซ้อน...",
          choices: [
            { text: "ฉันพยายามตีความหาความหมายที่ซ่อนอยู่", traits: { O: 2 } },
            { text: "ฉันดูความสวยงามภายนอก สีสัน และองค์ประกอบ", traits: { O: -1 } },
            { text: "ฉันรู้สึกเข้าไม่ถึง และชอบอะไรที่ชัดเจนตรงไปตรงมา", traits: { O: -2 } }
          ]
        },
        {
          text: "ระหว่าง 'ความจริงที่โหดร้าย' กับ 'ความฝันที่สวยงาม' คุณมักจะ...",
          choices: [
            { text: "ยืนหยัดอยู่บนความจริง แม้มันจะเจ็บปวด", traits: { O: -1, C: 1 } },
            { text: "หลบหนีเข้าไปในโลกแห่งจินตนาการบ่อยครั้ง", traits: { O: 2, N: 1 } },
            { text: "พยายามหาจุดกึ่งกลางที่จะทำให้ชีวิตเดินต่อไปได้", traits: { O: 0 } }
          ]
        },
        {
          text: "คุณชอบทำอะไรใหม่ๆ หรือไม่? เช่น อาหารแปลกๆ หรือเส้นทางที่ไม่คุ้นเคย",
          choices: [
            { text: "แน่นอน! ความซ้ำซากคือความน่าเบื่อ", traits: { O: 2 } },
            { text: "ก็ลองได้บ้าง ถ้ารู้ว่ามันปลอดภัยพอ", traits: { O: 0 } },
            { text: "ไม่ค่อยเท่าไหร่ ฉันชอบสิ่งที่ฉันรู้ใจอยู่แล้ว", traits: { O: -2 } }
          ]
        }
      ]
    },
    {
      title: "PART 3: THE HEART (หัวใจ)",
      desc: "เข้าสู่แกนกลางของความรู้สึก... อะไรคือสิ่งที่ขับเคลื่อนการตัดสินใจของคุณ?",
      questions: [
        {
          text: "หากเพื่อนทำผิดพลาดร้ายแรง และมาขอความช่วยเหลือ...",
          choices: [
            { text: "ช่วยทันทีด้วยความสงสาร เรื่องถูกผิดค่อยว่ากัน", traits: { A: 2, C: -1 } },
            { text: "วิเคราะห์ก่อนว่าช่วยแล้วจะเดือดร้อนไหม", traits: { A: -1, C: 1 } },
            { text: "สอนบทเรียนให้เขารู้จักรับผิดชอบตัวเอง", traits: { A: -2, C: 2 } }
          ]
        },
        {
          text: "คุณเห็นคนจรจัดนั่งอยู่ข้างทาง ความรู้สึกแรกที่แวบเข้ามาคือ?",
          choices: [
            { text: "ความสงสารจับใจ อยากเข้าไปช่วยเหลือ", traits: { A: 2 } },
            { text: "ความสงสัย ว่าทำไมเขาถึงมาอยู่ตรงจุดนี้", traits: { A: 0, C: 1 } },
            { text: "ความระแวง ว่าอาจจะไม่ปลอดภัย", traits: { A: -1, N: 1 } }
          ]
        },
        {
          text: "ในโลกอุดมคติของคุณ สังคมควรเป็นแบบไหน?",
          choices: [
            { text: "สังคมที่ทุกคนเท่าเทียม แบ่งปัน และเมตตาต่อกัน", traits: { A: 2 } },
            { text: "สังคมที่แข่งขันกันด้วยความสามารถ ใครเก่งกว่าก็ชนะ", traits: { A: -2, C: 2 } },
            { text: "สังคมที่มีระเบียบวินัย เคารพกฎกติกาอย่างเคร่งครัด", traits: { C: 2 } }
          ]
        },
        {
          text: "คุณมักจะให้อภัยคนที่ทำร้ายคุณได้ง่ายแค่ไหน?",
          choices: [
            { text: "ง่ายมาก ฉันไม่ชอบเก็บความแค้น", traits: { A: 2, N: -1 } },
            { text: "ยาก แต่ถ้าเขานิสัยดีขึ้นฉันก็โอเค", traits: { A: 0 } },
            { text: "ไม่มีวัน เจ็บแล้วต้องจำ", traits: { A: -2, N: 1 } }
          ]
        }
      ]
    },
    {
      title: "PART 4: THE HANDS (การกระทำ)",
      desc: "มาดูที่การลงมือทำ... คุณจัดการกับความวุ่นวายอย่างไร?",
      questions: [
        {
          text: "โต๊ะทำงานหรือห้องนอนของคุณ...",
          choices: [
            { text: "เป็นระเบียบ ทุกอย่างมีที่ทางชัดเจน", traits: { C: 2 } },
            { text: "รกหน่อยๆ แต่ฉันหาของเจอเสมอ (Chaos Order)", traits: { C: 0, O: 1 } },
            { text: "รกมาก จนบางครั้งก็ลืมว่าวางอะไรไว้ไหน", traits: { C: -2 } }
          ]
        },
        {
          text: "มีงานด่วนเข้ามาแทรกตารางชีวิตที่คุณวางแผนไว้...",
          choices: [
            { text: "หงุดหงิดมาก ที่แผนพังทลาย", traits: { C: 2, N: 1 } },
            { text: "ปรับตัวทันที ยืดหยุ่นไปตามสถานการณ์", traits: { C: -1, O: 1 } },
            { text: "เครียดจนทำอะไรไม่ถูก", traits: { N: 2, C: -1 } }
          ]
        }
      ]
    },
    {
      title: "PART 5: THE SHADOW (เงา)",
      desc: "ส่วนที่ลึกที่สุด... สิ่งที่คุณซ่อนไว้และไม่อยากบอกใคร",
      questions: [
        {
          text: "ความกลัวที่ลึกที่สุดในใจคุณคืออะไร?",
          choices: [
            { text: "การถูกทอดทิ้งให้อยู่คนเดียว", traits: { N: 2, E: 1 } },
            { text: "การล้มเหลวและไร้ความสามารถ", traits: { N: 2, C: 1 } },
            { text: "การถูกควบคุมจนสูญเสียตัวตน", traits: { N: 2, O: 1 } },
            { text: "การเป็นคนธรรมดาที่ไม่มีใครจดจำ", traits: { N: 2, E: 2 } },
            { text: "ความไม่แน่นอนของอนาคต", traits: { N: 2 } }
          ]
        },
        {
          text: "บ่อยแค่ไหนที่คุณรู้สึกว่า 'ตัวเองยังดีไม่พอ'?",
          choices: [
            { text: "เกือบตลอดเวลา แม้คนอื่นจะชมก็ตาม", traits: { N: 2 } },
            { text: "เฉพาะตอนที่ทำผิดพลาด", traits: { N: 0 } },
            { text: "แทบไม่เคย ฉันพอใจในตัวเอง", traits: { N: -2 } }
          ]
        },
        {
          text: "เมื่อเจอเรื่องเครียดจัดๆ ร่างกายหรือจิตใจคุณตอบสนองอย่างไร?",
          choices: [
            { text: "กินไม่ได้ นอนไม่หลับ วิตกกังวลสุดขีด", traits: { N: 2 } },
            { text: "อารมณ์แปรปรวน เดี๋ยวดีเดี๋ยวร้าย", traits: { N: 1 } },
            { text: "นิ่งสงบ พยายามใช้สติแก้ปัญหา", traits: { N: -2 } },
            { text: "ระบายอารมณ์ใส่คนรอบข้างโดยไม่รู้ตัว", traits: { N: 1, A: -1 } },
            { text: "เก็บตัวเงียบ หายไปจากโลกภายนอก", traits: { N: 1, E: -1 } }
          ]
        },
        {
          text: "ลึกๆ แล้ว คุณคิดว่าโลกใบนี้น่าอยู่ไหม?",
          choices: [
            { text: "โลกนี้โหดร้าย มีแต่อันตราย", traits: { N: 1, O: -1 } },
            { text: "โลกนี้สวยงาม และเต็มไปด้วยความหวัง", traits: { N: -1, O: 1 } },
            { text: "โลกก็คือโลก มีทั้งดีและร้ายปนกัน", traits: { N: -2 } }
          ]
        },
        {
          text: "คำถามสุดท้าย... หากกระจกแห่งสัจธรรมสะท้อน 'ปีศาจ' ในตัวคุณ ปีศาจตนนั้นกำลังทำอะไร?",
          choices: [
            { text: "กำลังร้องไห้ด้วยความเจ็บปวด", traits: { N: 2 } },
            { text: "กำลังทำลายข้าวของด้วยความโกรธ", traits: { N: 1, A: -1 } },
            { text: "กำลังนั่งนิ่งๆ ด้วยสายตาที่เย็นชา", traits: { A: -2 } },
            { text: "กำลังหัวเราะเยาะเย้ยทุกสิ่ง", traits: { O: 1, A: -1 } },
            { text: "ไม่มีปีศาจ มีแต่เด็กหลงทาง", traits: { N: 0, A: 1 } }
          ]
        }
      ]
    }
  ];

  // --- 2. ข้อมูลผลลัพธ์ (Archetypes + Compatibility + Guide) ---
  const archetypes = {
    visionary: {
      id: 'visionary',
      name: "The Visionary (ผู้นิมิต)",
      image : "/Visionary.png",
      clinical: "High Openness, High Agency",
      desc: "คุณคือผู้มองเห็นความเป็นไปได้ในความว่างเปล่า จิตใจของคุณเปิดกว้างและไม่ยึดติดกับกรอบเดิมๆ",
      analysis: "คุณมีคะแนน Openness to Experience สูง บ่งบอกถึงความคิดสร้างสรรค์ที่เป็นเลิศ คุณมองโลกในแบบที่ 'มันควรจะเป็น' มากกว่า 'ที่มันเป็นอยู่'",
      plain_speak: `คุณคือมนุษย์ประเภท 'ไอเดียร้อยล้าน แต่การกระทำสิบบาท' (หยอกๆ นะ!) 
      
      ชีวิตของคุณขับเคลื่อนด้วยคำว่า 'จะเป็นยังไงถ้า...' คุณมักจะตื่นเต้นกับโปรเจกต์ใหม่ๆ ฮอบบี้ใหม่ๆ หรือทฤษฎีแปลกๆ อยู่เสมอ คุณเกลียดกิจวัตรประจำวันที่น่าเบื่อหน่ายเหมือนเกลียดขี้หน้าแฟนเก่า การให้คุณนั่งทำงานเอกสารซ้ำๆ คือการทรมานทางจิตวิญญาณขั้นสูงสุด
      
      ในสายตาเพื่อนฝูง คุณดูเป็นคนลอยๆ เหมือนหลุดมาจากมิติอื่น เวลาคุยเรื่องซีเรียสคุณมักจะพาออกทะเลไปคุยเรื่องจักรวาลหรือปรัชญาเฉยเลย ข้อดีคือคุณไม่เคยตัดสินใครและเปิดกว้างมาก แต่ข้อเสียคือคุณมักจะ 'เท' งานกลางคันเมื่อความตื่นเต้นหมดลง หรือรับปากแล้วทำไม่ได้เพราะลืมคิดถึงความเป็นจริง`,
      advice: "จงรักษาจินตนาการไว้ แต่หา 'สมุดจด' หรือ 'เพื่อนสายระเบียบ' มาช่วยคุมโปรเจกต์ เพื่อให้ไอเดียเทพๆ ของคุณกลายเป็นความจริงได้ ไม่ใช่แค่ฝันกลางวัน",
      color: "#9b59b6",
      compatibility: {
        best: "The Hermit (นักปราชญ์) - เขาจะรับฟังและต่อยอดความคิดบ้าๆ ของคุณได้ลึกซึ้ง",
        worst: "The Guardian (ผู้พิทักษ์) - เขาจะมองว่าคุณเพ้อเจ้อ และพยายามดึงคุณลงมาสู่ความจริงที่น่าเบื่อ"
      },
      guide: [
        "อย่าบังคับให้เขาทำอะไรซ้ำซากจำเจ เขาจะเฉาตาย",
        "เปิดโอกาสให้เขาเสนอไอเดีย แม้มันจะดูเป็นไปไม่ได้ในตอนแรก",
        "ถ้าเขาเงียบไป อย่าตกใจ เขาแค่กำลังคุยกับตัวเองในจินตนาการ"
      ]
    },
    guardian: {
      id: 'guardian',
      name: "The Sentinel (ผู้พิทักษ์)",
      image : "/Sentinel.png",
      clinical: "High Conscientiousness, High Agreeableness",
      desc: "คุณคือเสาหลักที่มั่นคงท่ามกลางพายุ ความรับผิดชอบและความใส่ใจผู้อื่นคือหัวใจของคุณ",
      analysis: "คุณมีลักษณะ Pro-social personality สูงมาก มีความรับผิดชอบ มีระเบียบ และใส่ใจความรู้สึกคนรอบข้าง",
      plain_speak: `คุณคือ 'เดอะแบก' แห่งชาติ! ถ้าโลกนี้ขาดคุณไป ทุกอย่างคงพังพินาศใน 3 วัน
      
      คุณเป็นคนที่จำวันเกิดเพื่อนได้ทุกคน รู้ว่าใครแพ้กุ้ง รู้ว่าร้านไหนอร่อย เวลาไปเที่ยวทริปกลุ่ม คุณคือคนที่จองที่พัก วางแผน และคอยปลุกเพื่อนตอนเช้า ในที่ทำงานคุณคือคนที่เจ้านายไว้ใจที่สุดเพราะงานคุณเป๊ะมาก ไม่เคยเลท
      
      แต่ความจริงที่น่าเศร้าคือ... คุณเหนื่อยโฮก! คุณเสพติดการถูกต้องการ (Need to be needed) และปฏิเสธคนไม่เป็น คำว่า 'ไม่ว่าง' พูดจุกอยู่ที่คอแต่ไม่ออกเสียง คุณมักเก็บความน้อยใจไว้คนเดียวว่า 'ทำไมเราทำให้เขาขนาดนี้ แล้วเขาไม่เห็นทำกลับให้เราบ้าง' ซึ่งนั่นแหละคือกับดักที่คุณสร้างเอง`,
      advice: "การดูแลคนอื่นเป็นเรื่องของพระเอกนางเอก แต่การดูแลตัวเองเป็นเรื่องของมนุษย์ หัดพูดคำว่า 'ไม่' ให้ชินปาก แล้วโลกจะไม่ถล่มทลายอย่างที่คุณกลัวหรอก เชื่อสิ",
      color: "#2ecc71",
      compatibility: {
        best: "The Director (ผู้บัญชาการ) - เขาจะชื่นชมความเป๊ะของคุณ และช่วยตัดสินใจในเรื่องที่คุณลังเล",
        worst: "The Visionary (ผู้นิมิต) - ความไร้ระเบียบของเขาจะทำให้คุณเส้นเลือดในสมองแตก"
      },
      guide: [
        "ถ้าอยากให้เขาช่วยอะไร บอกรายละเอียดให้ชัดเจน อย่าพูดกว้างๆ",
        "ขอบคุณเขาบ่อยๆ เพราะเขามักทำดีปิดทองหลังพระ",
        "อย่าผิดนัด หรือเปลี่ยนแผนปุบปับ เขาจะเครียดมาก"
      ]
    },
    healer: {
      id: 'healer',
      name: "The Empath (ผู้เยียวยา)",
      image : "/Empath.png",
      clinical: "High Agreeableness, High Sensitivity",
      desc: "คุณสัมผัสความรู้สึกของโลกได้ลึกซึ้ง หัวใจของคุณอ่อนโยนแต่เปราะบาง",
      analysis: "คุณเป็น Highly Sensitive Person (HSP) คุณรับรู้อารมณ์ของคนอื่นได้ไวเหมือนมีเสาอากาศ ข้อดีคือความเห็นอกเห็นใจที่หาได้ยาก",
      plain_speak: `คุณคือ 'ฟองน้ำดูดซับอารมณ์' เดินได้ คุณไม่ได้แค่อ่านบรรยากาศออก แต่คุณ 'รู้สึก' ไปกับมันเลย
      
      ถ้าเพื่อนร้องไห้ คุณน้ำตาไหลก่อนเพื่อน ถ้าดูหนังเศร้า คุณดิ่งไป 3 วัน คุณเกลียดความขัดแย้งเข้าไส้ ถ้าเห็นคนทะเลาะกัน คุณจะตัวลีบและอยากหายตัวไปทันที คุณแคร์คำพูดคนอื่นมากถึงมากที่สุด ประโยคทักทายธรรมดาๆ อย่าง 'วันนี้ดูโทรมนะ' อาจทำให้คุณเก็บไปคิดวนเวียนจนนอนไม่หลับ
      
      คุณเป็นผู้ฟังที่ดีเยี่ยม ใครๆ ก็ชอบมาระบายความทุกข์กับคุณ แต่พอกลับถึงบ้าน คุณกลับรู้สึกหมดแรงเหมือนวิญญาณหลุดออกจากร่าง เพราะคุณแบกขยะอารมณ์ของชาวบ้านกลับมาด้วยเต็มหลัง`,
      advice: "สร้าง 'บาเรียกันคนประสาทแดก' ขึ้นมาบ้าง แยกให้ออกว่าอันไหนคือ 'ปัญหาของเขา' อันไหนคือ 'ปัญหาของเรา' อย่าใจดีพร่ำเพรื่อจนตัวเองกลายเป็นถังขยะอารมณ์",
      color: "#3498db",
      compatibility: {
        best: "The Shadow Walker (ผู้เดินในเงา) - เขาเข้าใจความเจ็บปวดของคุณโดยไม่ต้องพูดเยอะ",
        worst: "The Director (ผู้บัญชาการ) - ความตรงไปตรงมาของเขาอาจทำร้ายจิตใจคุณจนร้องไห้"
      },
      guide: [
        "พูดกับเขาด้วยน้ำเสียงอ่อนโยน อย่าตะคอก",
        "ถ้าเขาร้องไห้ แค่นั่งข้างๆ ก็พอ ไม่ต้องพยายามหาเหตุผล",
        "อย่าโกหกความรู้สึกกับเขา เขามีเรดาร์จับโกหกที่แม่นยำมาก"
      ]
    },
    commander: {
      id: 'commander',
      name: "The Director (ผู้บัญชาการ)",
      image : "/Director.png",
      clinical: "High Conscientiousness, Low Agreeableness",
      desc: "คุณเกิดมาเพื่อนำทางและสร้างความสำเร็จ ความเด็ดขาดคืออาวุธของคุณ",
      analysis: "คุณเป็นคน Task-oriented มองโลกด้วยตรรกะและเหตุผล เป้าหมายสำคัญกว่าความรู้สึก คุณมีความเป็นผู้นำสูง",
      plain_speak: `คุณคือคนประเภทที่ 'เห็นคนเดินช้าแล้วหงุดหงิด' เห็นคนทำงานไม่เป็นระบบแล้วอยากไล่ออก!
      
      สมองของคุณถูกเซ็ตมาเพื่อหา 'ทางลัดที่ดีที่สุด' เสมอ คุณชอบความเป๊ะ ความมีประสิทธิภาพ และเกลียดความเวิ่นเว้อ ถ้าต้องประชุม 3 ชั่วโมงโดยไม่มีสาระ คุณจะประสาทเสียทันที ในงานกลุ่ม ถ้าเพื่อนทำไม่ได้ดั่งใจ คุณจะรำคาญแล้วยึดงานมาทำเอง (แล้วก็บ่นทีหลังว่าเหนื่อย)
      
      คนภายนอกมักมองว่าคุณดุ เย็นชา หรือเข้าถึงยาก แต่จริงๆ แล้วคุณแค่เป็นคนชัดเจนและจริงใจที่สุดคนหนึ่ง คุณไม่ได้ใจร้าย คุณแค่ไม่อ้อมค้อม และคุณเชื่อว่าการทำงานให้สำเร็จคือการแสดงความรับผิดชอบที่ดีที่สุด`,
      advice: "โลกนี้ไม่ได้มีแค่ 'ถูก' กับ 'ผิด' บางที 'ความรู้สึก' ก็สำคัญพอๆ กับ 'ผลลัพธ์' ลองชะลอฝีเท้าลงแล้วฟังเรื่องไร้สาระของคนอื่นบ้าง คุณอาจจะเจอความสุขแบบใหม่",
      color: "#e74c3c",
      compatibility: {
        best: "The Sentinel (ผู้พิทักษ์) - เขาเป็นลูกมือชั้นยอดที่จะทำให้งานของคุณสมบูรณ์แบบ",
        worst: "The Empath (ผู้เยียวยา) - ความใช้อารมณ์เหนือเหตุผลของเขาจะทำให้คุณหงุดหงิด"
      },
      guide: [
        "เข้าประเด็นทันที อย่าอ้อมค้อม อย่าเกริ่นเยอะ",
        "ถ้าจะแย้งเขา ให้เอาข้อมูลและตัวเลขมาคุย อย่าใช้อารมณ์",
        "ทำตามสิ่งที่ตกลงกันไว้ให้ได้ เขาเกลียดคนดีแต่พูด"
      ]
    },
    philosopher: {
      id: 'philosopher',
      name: "The Hermit (นักปราชญ์)",
      image : "/Hermit.png",
      clinical: "High Introversion, High Openness",
      desc: "โลกภายในของคุณกว้างใหญ่กว่าจักรวาลภายนอก คุณพบความสุขในความเงียบและความคิด",
      analysis: "คุณเป็น Introspective Thinker พลังงานของคุณมาจากการอยู่คนเดียวและการตกผลึกทางความคิด",
      plain_speak: `คุณคือมนุษย์ที่สามารถ 'นั่งจ้องกำแพงแล้วคิดเรื่องจักรวาล' ได้เป็นชั่วโมงโดยไม่เบื่อ
      
      คุณมีโลกส่วนตัวที่กำแพงสูงเสียดฟ้า และหนา 8 ชั้น การจะให้ใครสักคนข้ามเข้ามาได้ต้องผ่านการสแกนแล้วสแกนอีก คุณเกลียด Small Talk (การคุยเรื่องดินฟ้าอากาศ) เข้าไส้ แต่ถ้าใครชวนคุยเรื่องทฤษฎีสมคบคิด ประวัติศาสตร์ หรือจิตวิทยา คุณจะตาเป็นประกายแล้วคุยน้ำไหลไฟดับทันที
      
      ปัญหาคือคุณมักจะใช้ชีวิตอยู่ในหัวตัวเองมากเกินไปจนลืมใช้ชีวิตจริงๆ บางทีเพื่อนทักแชทมา คุณอ่านแล้วตอบในใจ (แล้วก็ลืมตอบจริงๆ) ทำให้คนมองว่าหยิ่ง ทั้งที่จริงๆ คุณแค่... ขี้เกียจปั้นหน้าเข้าสังคม`,
      advice: "การคิดเป็นเรื่องดี แต่การลงมือทำสนุกกว่า อย่าขังตัวเองไว้ในถ้ำนานเกินไป ออกมาเจอแสงแดดและผู้คนบ้าง เผื่อจะเจอใครสักคนที่บ้าพอจะคุยเรื่องเดียวกับคุณ",
      color: "#f1c40f",
      compatibility: {
        best: "The Visionary (ผู้นิมิต) - บทสนทนาระหว่างคุณสองคนจะลึกซึ้งระดับจักรวาล",
        worst: "The Healer (ผู้เยียวยา) - ความต้องการการดูแลเอาใจใส่ของเขาจะทำให้คุณอึดอัด"
      },
      guide: [
        "อย่าโทรจิก หรือบุกรุกพื้นที่ส่วนตัวโดยไม่บอกล่วงหน้า",
        "ชวนคุยเรื่องลึกซึ้ง หนังสือ หนัง หรือทฤษฎีแปลกๆ",
        "เข้าใจว่าการที่เขาเงียบ ไม่ได้แปลว่าเขาโกรธ เขาแค่ชาร์จแบต"
      ]
    },
    shadow_walker: {
      id: 'shadow_walker',
      name: "The Shadow Walker (ผู้เร้นกายในเงามืด)",
      image : "/ShadowWalker.png",
      clinical: "High Neuroticism, Low Extraversion",
      desc: "คุณรู้จักความเจ็บปวดดีกว่าใคร และนั่นทำให้คุณเข้าใจด้านมืดของมนุษย์",
      analysis: "คุณมี Hyper-vigilance หรือการตระหนักรู้ถึงภัยคุกคามสูง คุณมักมองโลกในแง่ร้ายเพื่อเตรียมรับมือ นี่คือกลไกการเอาตัวรอด",
      plain_speak: `คุณคือคนที่ 'เช็คกลอนประตู 3 รอบก่อนนอน' และซ้อมบทสนทนาในหัวเป็นร้อยรอบก่อนจะโทรสั่งพิซซ่า
      
      สมองของคุณคือเครื่องจำลองสถานการณ์หายนะ (Disaster Simulator) ชั้นดี คุณมักจะคิดเผื่อทางหนีทีไล่ไว้เสมอสำหรับเหตุการณ์ที่เลวร้ายที่สุด คนอื่นอาจมองว่าคุณคิดมาก ขี้ระแวง หรือมองโลกในแง่ร้าย แต่หารู้ไม่ว่า... เพราะความขี้ระแวงนี่แหละที่ทำให้คุณ (และเพื่อนๆ) รอดตายมาได้หลายครั้ง
      
      คุณมีความเข้าใจในความเจ็บปวดลึกซึ้งกว่าใคร เพื่อนๆ มักจะวิ่งหาคุณเวลาอกหักหรือชีวิตพัง เพราะคุณจะไม่ตัดสินเขาด้วยคำพูดสวยหรู แต่จะนั่งลงข้างๆ แล้วบอกว่า 'เออ ชีวิตมันก็เฮงซวยแบบนี้แหละ'`,
      advice: "ความกังวลคือการจ่ายดอกเบี้ยให้กับปัญหาที่ยังมาไม่ถึง ผ่อนคลายบ้าง หายใจลึกๆ คุณเก่งและแกร่งกว่าที่คุณคิดเยอะ ไม่งั้นคุณไม่ผ่านมาถึงจุดนี้หรอก",
      color: "#8e44ad",
      compatibility: {
        best: "The Empath (ผู้เยียวยา) - เขาจะไม่ตัดสินความมืดมนของคุณ และพร้อมจะโอบกอดมัน",
        worst: "The Visionary (ผู้นิมิต) - ความโลกสวยเกินเหตุของเขาจะทำให้คุณรู้สึกรำคาญและไม่ปลอดภัย"
      },
      guide: [
        "อย่าบอกให้เขา 'สู้ๆ นะ' หรือ 'อย่าคิดมาก' มันดูปลอมสำหรับเขา",
        "แค่รับฟังความกังวลของเขาอย่างตั้งใจ ก็ได้ใจเขาไปเต็มๆ แล้ว",
        "ให้เวลาเขาเตรียมใจก่อนเริ่มทำอะไรใหม่ๆ อย่ามัดมือชก"
      ]
    }
  };

  // --- 3. ฟังก์ชันคำนวณ & Helper ---
  
  const calculateResult = () => {
    const { O, C, E, A, N } = scores;
    if (O > 2 && E > 0) return archetypes.visionary;
    if (C > 2 && A > 1) return archetypes.guardian;
    if (A > 2 && N > 1) return archetypes.healer;
    if (C > 2 && A < 1) return archetypes.commander;
    if (O > 1 && E < -1) return archetypes.philosopher;
    if (N > 2) return archetypes.shadow_walker;
    return archetypes.guardian;
  };

  const getUniqueReport = (archetypeKey, scores) => {
    // ป้องกัน error กรณีไม่มีคะแนนส่งมา
    if (!scores) return "-";
    
    const { O, C, E, A, N } = scores;

    // แปลง key เป็นตัวเล็กทั้งหมดเพื่อความชัวร์ในการเช็ค (เผื่อส่งมาเป็น 'Visionary')
    const key = archetypeKey?.toLowerCase();

    if (key === 'visionary') {
      if (C > 1) return "สิ่งที่คุณต่างจากผู้นิมิตทั่วไปคือ 'ความมีวินัย' (High Conscientiousness) ปกติคนสายนี้มักฝันแล้วทำไม่จบ แต่คุณคือ 'นักสร้างฝันที่เป็นจริง' คุณมีความสามารถในการเปลี่ยนไอเดียอากาศธาตุให้กลายเป็นโปรเจกต์ที่จับต้องได้ ซึ่งหายากมาก";
      if (A > 1) return "สิ่งที่คุณต่างจากผู้นิมิตทั่วไปคือ 'หัวใจที่อ่อนโยน' (High Agreeableness) คนสายนี้มักสนใจไอเดียมากกว่าความรู้สึกคน แต่คุณกลับแคร์ทุกคน คุณคือนักปฏิวัติที่ขับเคลื่อนด้วยความรัก ไม่ใช่แค่ตรรกะ";
      if (N > 1) return "สิ่งที่คุณต่างจากผู้นิมิตทั่วไปคือ 'ความสมบูรณ์แบบ' (High Sensitivity) คุณไม่ได้แค่คิดงานใหม่ๆ แต่คุณกังวลกับรายละเอียดเล็กๆ น้อยๆ งานของคุณจึงมีความประณีตและลึกซึ้งกว่าคนอื่น";
      return "สิ่งที่คุณต่างจากผู้นิมิตทั่วไปคือ 'ความบริสุทธิ์ของจินตนาการ' (Pure Openness) คะแนนความคิดสร้างสรรค์ของคุณพุ่งทะลุเพดาน คุณคือต้นฉบับของความแปลกใหม่ที่หาใครเลียนแบบได้ยาก";
    }

    if (key === 'guardian') {
      if (N < -1) return "สิ่งที่คุณต่างจากผู้พิทักษ์ทั่วไปคือ 'ความนิ่งสงบ' (High Stability) ปกติคนสายดูแลมักจะเครียดและกังวลแทนคนอื่น แต่คุณกลับนิ่งเหมือนหินผา เป็นที่พึ่งที่แข็งแกร่งที่สุดในยามวิกฤต";
      if (O > 1) return "สิ่งที่คุณต่างจากผู้พิทักษ์ทั่วไปคือ 'หัวก้าวหน้า' (High Openness) คุณมีระเบียบแต่ไม่หัวโบราณ คุณพร้อมจะฉีกกฎเดิมๆ เพื่อดูแลคนในปกครองให้ดียิ่งขึ้น คุณคือผู้พิทักษ์ยุคใหม่";
      if (E > 1) return "สิ่งที่คุณต่างจากผู้พิทักษ์ทั่วไปคือ 'พลังงานเหลือล้น' (High Extraversion) คุณไม่ได้แค่ดูแลเงียบๆ แต่คุณเป็นผู้นำเชียร์ เป็นเจ๊ดันที่คอยปลุกพลังให้ทุกคนลุกขึ้นสู้";
      return "สิ่งที่คุณต่างจากผู้พิทักษ์ทั่วไปคือ 'ความทุ่มเทระดับตำนาน' (Pure Altruism) คะแนนความใส่ใจของคุณสูงลิบลิ่ว คุณไม่ได้ทำเพราะหน้าที่ แต่ทำเพราะมันคือลมหายใจของคุณ";
    }

    if (key === 'healer') {
      if (C > 1) return "สิ่งที่คุณต่างจากผู้เยียวยาทั่วไปคือ 'ความเข้มแข็งในการลงมือทำ' (High Conscientiousness) คุณไม่ได้แค่นั่งร้องไห้ไปกับเพื่อน แต่คุณลุกขึ้นมาช่วยแก้ปัญหาให้พวกเขาอย่างเป็นระบบ";
      if (O > 1) return "สิ่งที่คุณต่างจากผู้เยียวยาทั่วไปคือ 'ความลึกซึ้งทางปรัชญา' (High Openness) คุณไม่ได้แค่ปลอบใจด้วยคำหวาน แต่คุณช่วยชี้ทางสว่างและให้ปัญญาแก่ผู้คนที่หลงทาง";
      if (E < -1) return "สิ่งที่คุณต่างจากผู้เยียวยาทั่วไปคือ 'ความสงบเงียบ' (High Introversion) การเยียวยาของคุณไม่ต้องใช้คำพูดเยอะ แค่การนั่งอยู่ข้างๆ ของคุณก็มีพลังการรักษาที่มหาศาลแล้ว";
      return "สิ่งที่คุณต่างจากผู้เยียวยาทั่วไปคือ 'เรดาร์ทางอารมณ์ที่แม่นยำ' (Ultra Sensitivity) คุณอ่านใจคนได้ทะลุปรุโปร่งยิ่งกว่าหมดู ไม่มีใครโกหกความรู้สึกต่อหน้าคุณได้";
    }

    if (key === 'commander') {
      if (A > 0) return "สิ่งที่คุณต่างจากผู้บัญชาการทั่วไปคือ 'วาทศิลป์' (Moderate Agreeableness) คุณเด็ดขาดแต่ไม่ก้าวร้าว คุณรู้วิธีสั่งงานให้คนเต็มใจทำ ไม่ใช่ทำเพราะกลัว ซึ่งเป็นคุณสมบัติของผู้นำที่ยิ่งใหญ่";
      if (O > 1) return "สิ่งที่คุณต่างจากผู้บัญชาการทั่วไปคือ 'วิสัยทัศน์' (High Openness) คุณไม่ได้แค่สั่งงานตามคู่มือ แต่คุณมองเห็นอนาคตและพาทีมไปสู่ทิศทางใหม่ๆ เสมอ";
      if (N > 1) return "สิ่งที่คุณต่างจากผู้บัญชาการทั่วไปคือ 'ความระมัดระวัง' (High Sensitivity) คุณไม่ได้บ้าอำนาจจนประมาท แต่คุณคิดแผนสำรองไว้เสมอ ความสำเร็จของคุณจึงปลอดภัยและมั่นคง";
      return "สิ่งที่คุณต่างจากผู้บัญชาการทั่วไปคือ 'ประสิทธิภาพเครื่องจักร' (Pure Efficiency) คุณตัดอารมณ์ออกจากการตัดสินใจได้ 100% ทำให้คุณแก้ปัญหาได้เร็วกว่าคนอื่นถึง 2 เท่า";
    }

    if (key === 'philosopher') {
      if (A > 1) return "สิ่งที่คุณต่างจากนักปราชญ์ทั่วไปคือ 'ความอบอุ่น' (High Agreeableness) ปกติคนสายนี้จะเย็นชา แต่คุณกลับใจดีและพร้อมแบ่งปันความรู้ คุณคือครูผู้เมตตาที่ใครๆ ก็อยากเข้าหา";
      if (C > 1) return "สิ่งที่คุณต่างจากนักปราชญ์ทั่วไปคือ 'ความเอาจริงเอาจัง' (High Conscientiousness) คุณไม่ได้แค่คิดทฤษฎี แต่คุณพิสูจน์มัน คุณคือนักวิชาการหรือผู้เชี่ยวชาญตัวจริงในสายงาน";
      if (N > 1) return "สิ่งที่คุณต่างจากนักปราชญ์ทั่วไปคือ 'ความลึกซึ้งของอารมณ์' (High Sensitivity) งานหรือความคิดของคุณมักแฝงไปด้วยความเจ็บปวดและความงาม ทำให้มันกินใจผู้คน";
      return "สิ่งที่คุณต่างจากนักปราชญ์ทั่วไปคือ 'โลกภายในที่ไร้ขอบเขต' (Deep Introversion) คุณสามารถมีความสุขได้ด้วยตัวคนเดียวอย่างแท้จริง เป็นอิสระจากความวุ่นวายของโลกภายนอก";
    }

    if (key === 'shadow_walker') {
      if (A > 1) return "สิ่งที่คุณต่างจากผู้เดินในเงาทั่วไปคือ 'หัวใจนักบุญ' (High Agreeableness) คุณแบกความเจ็บปวดไว้เองเพื่อปกป้องคนอื่น คุณคือฮีโร่ในเงามืดอย่างแท้จริง";
      if (O > 1) return "สิ่งที่คุณต่างจากผู้เดินในเงาทั่วไปคือ 'ศิลปะแห่งความมืด' (High Openness) คุณเปลี่ยนความเจ็บปวดและความกลัวให้กลายเป็นงานศิลปะ เพลง หรือความคิดที่งดงาม";
      if (C > 1) return "สิ่งที่คุณต่างจากผู้เดินในเงาทั่วไปคือ 'การเตรียมพร้อม' (High Conscientiousness) คุณไม่ได้แค่นั่งกังวล แต่คุณวางแผนรับมือภัยพิบัติไว้หมดแล้ว คุณคือคนที่รอดคนสุดท้ายในหนังซอมบี้";
      return "สิ่งที่คุณต่างจากผู้เดินในเงาทั่วไปคือ 'สัญชาตญาณการเอาตัวรอด' (Pure Survival Instinct) เซนส์ของคุณแม่นยำจนน่ากลัว คุณรู้ตัวก่อนเสมอเมื่อมีภัยอันตราย";
    }

    return "ความสมดุลของคุณคือสิ่งที่ทำให้คุณพิเศษ คุณสามารถปรับตัวเข้ากับสถานการณ์ต่างๆ ได้ดีเยี่ยม";
  };

  const getTraitAnalysis = (trait, score) => {
    let level = "";
    let text = "";
    const percentage = Math.min(100, Math.max(0, 50 + (score * 10)));
    if (percentage >= 70) {
      level = "สูง (High)";
      if (trait === 'O') text = "คุณเปิดกว้างต่อไอเดียใหม่ๆ ชอบจินตนาการและเรียนรู้สิ่งนามธรรม";
      if (trait === 'C') text = "คุณมีระเบียบวินัยสูงมาก วางแผนล่วงหน้าและทำงานเสร็จตรงเวลาเสมอ";
      if (trait === 'E') text = "คุณได้รับพลังงานจากผู้คน ชอบการสังสรรค์และเป็นจุดสนใจ";
      if (trait === 'A') text = "คุณให้ความสำคัญกับความปรองดอง แคร์ความรู้สึกคนอื่นมากกว่าตนเอง";
      if (trait === 'S') text = "คุณจัดการความเครียดได้ดีเยี่ยม นิ่งสงบแม้เจอพายุอารมณ์";
    } else if (percentage <= 30) {
      level = "ต่ำ (Low)";
      if (trait === 'O') text = "คุณชอบสิ่งที่จับต้องได้จริง ยึดมั่นในขนบธรรมเนียมและวิธีที่คุ้นเคย";
      if (trait === 'C') text = "คุณยืดหยุ่นสูง ชอบด้นสด (Improvise) มากกว่าทำตามแผนเป๊ะๆ";
      if (trait === 'E') text = "คุณชาร์จพลังจากการอยู่คนเดียว (Introvert) และชอบความสงบ";
      if (trait === 'A') text = "คุณกล้าชน เน้นความถูกต้องและเหตุผล ตรงไปตรงมาไม่อ้อมค้อม";
      if (trait === 'S') text = "คุณมีความละเอียดอ่อนทางอารมณ์สูง ระมัดระวังตัวและตื่นตัวเสมอ";
    } else {
      level = "ปานกลาง (Moderate)";
      text = "คุณมีความสมดุลในด้านนี้ ปรับตัวได้ตามสถานการณ์";
    }
    return { percentage, level, text };
  };

  const handleAnswer = (traits) => {
    const newScores = { ...scores };
    Object.keys(traits).forEach(key => {
      newScores[key] = (newScores[key] || 0) + traits[key];
    });
    setScores(newScores);
    setFade(true);
    setTimeout(() => {
      if (currentQ < parts[currentPart].questions.length - 1) {
        setCurrentQ(curr => curr + 1);
      } else {
        if (currentPart < parts.length - 1) {
          setCurrentPart(curr => curr + 1);
          setCurrentQ(0);
        } else {
          setPhase('analyzing');
          setTimeout(() => {
            // 1. คำนวณผลลัพธ์ออกมาเป็นตัวแปร
            const finalResult = calculateResult(); 
            
            // 2. สั่งบันทึกข้อมูลลง Firebase
            saveToFirebase(finalResult); 
            
            // 3. เปลี่ยนไปหน้าแสดงผล
            setPhase('result'); 
          }, 3000);
        }
      }
      setFade(false);
    }, 500);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [phase]);

  const resultData = phase === 'result' ? calculateResult() : null;

  return (
    <div className="main-container">
      <div className={`bg-layer ${phase === 'result' ? 'bg-result' : ''}`} 
           style={{backgroundImage: 'url(https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?q=80&w=2000)'}}>
      </div>
      <div className="overlay"></div>
      {/* --- วางแทรกตรงนี้ (ระหว่าง overlay กับ intro) --- */}
      <div className="fog-layer"></div>
      <div className="firefly-layer">
        {[...Array(20)].map((_,i) => <div key={i} className="firefly" style={{left: Math.random()*100+'%', animationDelay: Math.random()*5+'s', top: Math.random()*100+'%'}}></div>)}
      </div>
      <div className="audio-control" onClick={toggleAudio}>{isMuted ? '🔇' : '🔊'}</div>
      {/* ----------------------------------------------- */}

      {phase === 'intro' && (
        <div className="content-box intro-box">
          <h1 className="glitch-title">THE DEPTHS</h1>
          <p className="subtitle">แบบทดสอบจิตวิญญาณ 5 ระดับชั้น</p>
          <div className="divider"></div>
          <p className="intro-desc">
            การเดินทางครั้งนี้ไม่ใช่เพื่อความบันเทิง...<br/>
            แต่เพื่อปอกเปลือกตัวตนของคุณทีละชั้น<br/>
            จากหน้ากากที่คุณสวมใส่ สู่เงามืดที่คุณซ่อนเร้น
          </p>
          <button className="mystic-btn" onClick={goToProfile}>เข้าสู่ส่วนลึกของจิตวิญญาณ</button>
        </div>
      )}

      {/* --- วางแทรกตรงนี้ (ระหว่างบรรทัด 480 กับ 482) --- */}
      {phase === 'profile' && (
        <div className="content-box">
          <h2 className="section-title" style={{marginBottom:30}}>ระบุตัวตนของคุณ</h2>
          
          <div className="input-group">
            <span className="input-label">ชื่อเล่น / NICKNAME</span>
            <input className="mystic-input" type="text" placeholder="กรอกชื่อเล่น..."
              value={userInfo.nickname} onChange={(e) => setUserInfo({...userInfo, nickname: e.target.value})} />
          </div>

          <div className="input-group">
            <span className="input-label">อายุ / AGE</span>
            <input className="mystic-input" type="number" placeholder="กรอกอายุ..."
              value={userInfo.age} onChange={(e) => setUserInfo({...userInfo, age: e.target.value})} />
          </div>

          <div className="input-group">
            <span className="input-label">เพศ / GENDER</span>
            <div className="gender-grid">
              {['ชาย', 'หญิง', 'LGBTQ+', 'ไม่ระบุ'].map((g) => (
                <button key={g} className={`gender-btn ${userInfo.gender === g ? 'selected' : ''}`}
                  onClick={() => setUserInfo({...userInfo, gender: g})}>{g}</button>
              ))}
            </div>
          </div>

          <button className="mystic-btn" style={{marginTop:20}} onClick={confirmAndStart}>
            ยืนยันและเริ่มดำดิ่ง
          </button>
        </div>
      )}
      {/* ------------------------------------------------ */}

      {phase === 'test' && (
        <div className={`content-box test-box ${fade ? 'fading' : ''}`}>
          <div className="part-header">
            <span className="part-label">{parts[currentPart].title}</span>
            <div className="progress-dots">
              {parts.map((_, i) => (
                <div key={i} className={`dot ${i === currentPart ? 'active' : ''} ${i < currentPart ? 'completed' : ''}`}></div>
              ))}
            </div>
          </div>
          <h3 className="part-desc">{parts[currentPart].desc}</h3>
          <div className="question-card">
            <h2 className="question-text">{parts[currentPart].questions[currentQ].text}</h2>
            <div className="choices-list">
              {parts[currentPart].questions[currentQ].choices.map((c, i) => (
                <button key={i} className="choice-btn" onClick={() => handleAnswer(c.traits)}>
                  {c.text}
                </button>
              ))}
            </div>
            <div className="q-counter">
              Question {currentQ + 1} / {parts[currentPart].questions.length}
            </div>
          </div>
        </div>
      )}

      {phase === 'analyzing' && (
        <div className="analyzing-screen">
          <div className="spinner"></div>
          <p>กำลังวิเคราะห์โครงสร้างจิตใจ...</p>
        </div>
      )}

      {phase === 'result' && resultData && (
        <div className="result-landing">
          
          <section className="result-hero" style={{borderTopColor: resultData.color}}>
            <p className="archetype-intro">ตัวตนที่แท้จริงของคุณ ({userInfo.nickname}) คือ</p>
            <h1 className="archetype-name" style={{color: resultData.color}}>{resultData.name}</h1>
            {/* --- เพิ่มใหม่: กรอบรูปตัวละคร --- */}
            <div className="char-img-container" style={{color: resultData.color}}>
              <img src={resultData.image} alt={resultData.name} className="char-img" />
            </div>
            {/* ------------------------------- */}
            <p className="archetype-quote">"{resultData.desc}"</p>
          </section>

          {/* สรุปแบบภาษาคน (Real Talk) */}
          <section className="result-section real-talk-section">
            <h2 className="section-title">สรุปแบบภาษาคน (Real Talk)</h2>
            <div className="real-talk-card">
               <p className="real-talk-text">{resultData.plain_speak}</p>
            </div>
          </section>

          {/* Compatibility */}
          <section className="result-section guide-section">
            <h2 className="section-title">ความเข้ากันได้ & คู่มือการใช้งาน</h2>
            <div className="compat-grid">
              <div className="compat-box best-match">
                <span className="icon">❤️</span>
                <h3>เข้ากันได้ดีกับ</h3>
                <p>{resultData.compatibility.best}</p>
              </div>
              <div className="compat-box worst-match">
                <span className="icon">⚡</span>
                <h3>ระวังเป็นพิเศษกับ</h3>
                <p>{resultData.compatibility.worst}</p>
              </div>
            </div>
            <div className="manual-box">
              <h3>📖 วิธีเข้าหาคนประเภท "{resultData.name}"</h3>
              <ul>
                {resultData.guide.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Clinical Analysis */}
          <section className="result-section clinical-section">
            <h2 className="section-title">มุมมองจิตวิทยา (Clinical Perspective)</h2>
            <div className="clinical-card">
              <div className="clinical-icon">⚕️</div>
              <div className="clinical-body">
                <h3>ผลการวิเคราะห์โครงสร้างบุคลิกภาพ</h3>
                <p>{resultData.analysis}</p>
                
                {/* Unique Report */}
                <div className="unique-report-box">
                  <h4>🧬 ความพิเศษทางพันธุกรรม (Unique Signature)</h4>
                  <p>
                    {(() => {
                      if (!resultData) return "";
                      const currentKey = Object.keys(archetypes).find(key => archetypes[key].name === resultData.name);
                      return getUniqueReport(currentKey, scores);
                    })()}
                  </p>
                </div>

                {/* Graph */}
                <div className="stat-grid">
                  {(() => {
                    const { percentage, level, text } = getTraitAnalysis('O', scores.O);
                    return (
                      <div className="stat-item-group">
                        <div className="stat-header">
                          <span>การเปิดรับสิ่งใหม่ (Openness)</span>
                          <span className="stat-percent">{percentage}%</span>
                        </div>
                        <div className="bar-container">
                          <div className="bar"><div style={{width: `${percentage}%`}}></div></div>
                        </div>
                        <p className="stat-explain">ระดับ: {level} — {text}</p>
                      </div>
                    );
                  })()}
                  {(() => {
                    const { percentage, level, text } = getTraitAnalysis('C', scores.C);
                    return (
                      <div className="stat-item-group">
                        <div className="stat-header">
                          <span>ความรับผิดชอบ (Conscientiousness)</span>
                          <span className="stat-percent">{percentage}%</span>
                        </div>
                        <div className="bar-container">
                          <div className="bar"><div style={{width: `${percentage}%`}}></div></div>
                        </div>
                        <p className="stat-explain">ระดับ: {level} — {text}</p>
                      </div>
                    );
                  })()}
                  {(() => {
                    const { percentage, level, text } = getTraitAnalysis('E', scores.E);
                    return (
                      <div className="stat-item-group">
                        <div className="stat-header">
                          <span>การเข้าสังคม (Extraversion)</span>
                          <span className="stat-percent">{percentage}%</span>
                        </div>
                        <div className="bar-container">
                          <div className="bar"><div style={{width: `${percentage}%`}}></div></div>
                        </div>
                        <p className="stat-explain">ระดับ: {level} — {text}</p>
                      </div>
                    );
                  })()}
                  {(() => {
                    const { percentage, level, text } = getTraitAnalysis('A', scores.A);
                    return (
                      <div className="stat-item-group">
                        <div className="stat-header">
                          <span>ความเห็นอกเห็นใจ (Agreeableness)</span>
                          <span className="stat-percent">{percentage}%</span>
                        </div>
                        <div className="bar-container">
                          <div className="bar"><div style={{width: `${percentage}%`}}></div></div>
                        </div>
                        <p className="stat-explain">ระดับ: {level} — {text}</p>
                      </div>
                    );
                  })()}
                  {(() => {
                    const stabilityScore = -scores.N;
                    const { percentage, level, text } = getTraitAnalysis('S', stabilityScore);
                    return (
                      <div className="stat-item-group">
                        <div className="stat-header">
                          <span>ความมั่นคงทางใจ (Stability)</span>
                          <span className="stat-percent">{percentage}%</span>
                        </div>
                        <div className="bar-container">
                          <div className="bar"><div style={{width: `${percentage}%`}}></div></div>
                        </div>
                        <p className="stat-explain">ระดับ: {level} — {text}</p>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </section>

          <section className="result-section advice-section">
            <h2 className="section-title">คำแนะนำเพื่อการเติบโต (Prescription)</h2>
            <p className="advice-text">{resultData.advice}</p>
            <button className="restart-full-btn" onClick={() => window.location.reload()}>
              เริ่มการวิเคราะห์ใหม่
            </button>
          </section>

        </div>
      )}
    </div>
  );
}

export default App;