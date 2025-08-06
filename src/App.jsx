import React from 'react';


const Button = ({ buttonText, buttonStyle }) => {
  return (
    <button style={buttonStyle}>
      {buttonText}
    </button>
  );
};

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    backgroundColor: '#f5f5f5'
  },
  learnButton: {
    background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  addToCartButton: {
    background: 'linear-gradient(45deg, #ff6b6b 0%, #ee5a52 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 3px 5px rgba(0,0,0,0.1)'
  },
  addToCartButtonSecondary: {
    background: 'linear-gradient(45deg, #4ecdc4 0%, #44a08d 100%)',
    color: 'white',
    border: '2px solid #44a08d',
    padding: '10px 20px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 3px 5px rgba(0,0,0,0.1)'
  },
  heroSection: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
    borderRadius: '15px',
    marginBottom: '40px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '20px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    marginBottom: '30px',
    opacity: '0.9'
  },
  productsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    marginTop: '40px'
  },
  productCard: {
    background: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  },
  productImage: {
    width: '100%',
    height: '200px',
    background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
    borderRadius: '10px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  productTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#333'
  },
  productDescription: {
    color: '#666',
    marginBottom: '15px',
    lineHeight: '1.6'
  },
  productPrice: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#ff6b6b',
    marginBottom: '20px'
  },
  demoInfo: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    borderLeft: '5px solid #667eea'
  },
  demoTitle: {
    color: '#333',
    fontSize: '1.3rem',
    fontWeight: '600',
    marginBottom: '10px'
  },
  demoDescription: {
    color: '#666',
    lineHeight: '1.6'
  },
  codeHighlight: {
    background: '#f8f9fa',
    padding: '2px 6px',
    borderRadius: '4px',
    fontFamily: "'Courier New', monospace",
    color: '#e83e8c',
    fontWeight: '600'
  }
};

const App = () => {
  return (
    <div style={styles.container}>

      {/* Demo Information Section */}
      <div style={styles.demoInfo}>
        <div style={styles.demoTitle}>🎯 React Props Demo - Button Component</div>
        <div style={styles.demoDescription}>
          แสดงการใช้งาน Props เพื่อทำให้ Button Component มีความยืดหยุ่น:
          <br />• <span style={styles.codeHighlight}>buttonText</span> - ปรับแต่งข้อความบนปุ่ม
          <br />• <span style={styles.codeHighlight}>buttonStyle</span> - ปรับแต่งสไตล์ของปุ่ม
          <br />• <strong>Loose Coupling:</strong> Component สามารถทำงานแยกจากกันและนำกลับมาใช้ได้ง่าย
        </div>
      </div>

      {/* Hero Section with Learn More Button */}
      <div style={styles.heroSection}>
        <h1 style={styles.heroTitle}>ยินดีต้อนรับสู่ร้านค้าออนไลน์</h1>
        <p style={styles.heroSubtitle}>
          ค้นหาสินค้าคุณภาพดีที่คัดสรรมาเป็นพิเศษ
        </p>
        {/* Todo 2 & 5: กำหนด Props buttonText="Learn More" และ buttonStyle="learnButton" */}
        <Button buttonText="Learn More" buttonStyle={styles.learnButton} />
      </div>

      {/* Products Section */}
      <div style={styles.productsSection}>
        {/* Product 1 */}
        <div style={styles.productCard}>
          <div style={styles.productImage}>📱 Product Image</div>
          <div style={styles.productTitle}>สมาร์ทโฟนรุ่นใหม่</div>
          <div style={styles.productDescription}>
            สมาร์ทโฟนล่าสุดพร้อมเทคโนโลยีล้ำสมัย กล้องคมชัด แบตเตอรี่อึด
          </div>
          <div style={styles.productPrice}>฿25,990</div>
          {/* Todo 3 & 6: กำหนด Props buttonText="Add to Cart" และ buttonStyle="addToCartButton" */}
          <Button buttonText="Add to Cart" buttonStyle={styles.addToCartButton} />
        </div>

        {/* Product 2 */}
        <div style={styles.productCard}>
          <div style={styles.productImage}>💻 Product Image</div>
          <div style={styles.productTitle}>แล็ปท็อปเกมมิ่ง</div>
          <div style={styles.productDescription}>
            แล็ปท็อปประสิทธิภาพสูง เหมาะสำหรับเกมมิ่งและงานกราฟิก
          </div>
          <div style={styles.productPrice}>฿45,990</div>
          {/* Todo 3 & 6: กำหนด Props buttonText="Add to Cart" และ buttonStyle="addToCartButton" */}
          <Button buttonText="Add to Cart" buttonStyle={styles.addToCartButton} />
        </div>

        {/* Product 3 */}
        <div style={styles.productCard}>
          <div style={styles.productImage}>🎧 Product Image</div>
          <div style={styles.productTitle}>หูฟังไร้สาย</div>
          <div style={styles.productDescription}>
            หูฟังไร้สายคุณภาพเสียงเยี่ยม พร้อมระบบตัดเสียงรบกวน
          </div>
          <div style={styles.productPrice}>฿8,990</div>
          {/* Todo 3 & 7: กำหนด Props buttonText="Add to Cart" และ buttonStyle="addToCartButtonSecondary" */}
          <Button buttonText="Add to Cart" buttonStyle={styles.addToCartButtonSecondary} />
        </div>
      </div>
    </div>
  );
};

export default App;