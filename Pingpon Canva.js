import React from 'react';
import './App.css';

export default function LoveSlide() {
  return (
    <div className="app">
      <section className="section hero">
        <img 
          src="/images/pingpong.jpg" 
          alt="น้องปิงปอง 1" 
          style={{ width: '400px', borderRadius: '16px', marginBottom: '20px' }} 
        />
        <h1>To: Pingpong</h1>
        <p>
          ไม่ว่าตอนนี้เค้ากับอ้วนจะอยู่ในสถานะไหนหรือห่างกันแค่ไหน
          ความรู้สึกของเค้าที่มีให้อ้วนยังเหมือนเดิมทุกอย่าง
          และจะทำให้อ้วนเห็นถึงความพยายามที่เค้าจะแก้ไขทุกอย่างที่เค้าได้ทำผิดพลาดไป
        </p>
      </section>

      <section className="section content" style={{backgroundColor: '#ffe4e1'}}>
        <img 
          src="/images/pingpong2.jpg" 
          alt="น้องปิงปอง 2" 
          style={{ width: '400px', borderRadius: '16px', marginBottom: '20px' }} 
        />
        <h2>ความทรงจำที่พิเศษ</h2>
        <p>
          อ้วนเป็นคนพิเศษที่เข้ามาเติมเต็มทุกวันของเค้าให้สดใสแล้วมีความสุขมากๆ 
          การได้เจอและใช้เวลาร่วมกันกับอ้วนคือสิ่งที่ดีที่สุดที่เกิดขึ้นในชีวิตเค้า
        </p>
      </section>

      <section className="section content" style={{backgroundColor: '#fff7c0'}}>
        <img 
          src="/images/pingpong3.jpg" 
          alt="น้องปิงปอง 3" 
          style={{ width: '400px', borderRadius: '16px', marginBottom: '20px' }} 
        />
        <h2>ไม่ว่าจะเกิดอะไรขึ้น</h2>
        <p>
          เค้ายังอยู่ตรงนี้เสมอ พร้อมรอคอยวันที่เค้ากับอ้วนจะได้กลับมาพูดคุยกัน และกลับมาเรียนรู้ไปด้วยกันอีกครั้ง
        </p>
      </section>

      <section className="section contact" style={{backgroundColor: '#d0f0c0'}}>
        <img 
          src="/images/pingpong4.jpg" 
          alt="น้องปิงปอง 4" 
          style={{ width: '400px', borderRadius: '16px', marginBottom: '20px' }} 
        />
        <h2>และหากมีโอกาสอีกครั้ง</h2>
        <p>
          เค้าจะดูแลอ้วนให้ดีที่สุดเท่าที่จะทำได้ ไม่ให้อ้วนต้องรู้สึกไม่สบายใจ หรือโดดเดี่ยวอีกต่อไป
          รวมถึงสิ่งที่เค้าตั้งใจจะปรับเปลี่ยน ในสิ่งที่เค้าได้ตั้งใจบอกไว้ ให้อ้วนเห็นว่าเค้าก็ทำมันได้จริงๆ 
          เพื่อไม่ทำให้อ้วนต้องรู้สึกอึดอัด หรือรู้สึกว่าโดนตีกรอบอีกต่อไป
        </p>
      </section>

<section className="section contact" style={{ backgroundColor: '#FEC4A2' }}>
  <img 
    src="/images/bp.jpg" 
    alt="bp" 
    style={{ width: '400px', borderRadius: '16px', marginBottom: '20px' }} 
  />
  <p style={{ fontSize: '26px', color: '#333', marginTop: '10px' }}>
    เค้ารักอ้วนมากนะ เรากลับมาเป็นเหมือนเดิมได้ไหม ทุกครั้งที่อ้วนหายไป เค้าคิดถึงมากๆ และไม่อยากให้อ้วนหายไปไหน
    
    From: P' Benz | ❤️
  </p>
</section>



    </div> 
  );
}
