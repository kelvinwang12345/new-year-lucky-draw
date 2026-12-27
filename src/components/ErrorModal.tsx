import { AlertTriangle, ShieldAlert } from 'lucide-react';

interface ErrorModalProps {
  onStartQuiz: () => void;
}

export function ErrorModal({ onStartQuiz }: ErrorModalProps) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="error-modal">
        <div className="error-hazard-bar" />
        <div className="error-modal-body">
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#FEE2E2',
              color: '#DC2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShieldAlert size={36} />
          </div>

          <span className="error-code-pill">
            ERROR 520 · 抽獎系統緊急煞停
          </span>

          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#991B1B' }}>
            ⚠️ 發生系統錯誤！轉盤已暫時鎖定
          </h2>

          <p style={{ fontSize: '0.98rem', lineHeight: 1.65, color: '#4B5563' }}>
            系統偵測到你想直接抽大獎，但尚未通過
            <strong style={{ color: '#DC2626' }}>「女朋友資格小問答比賽」</strong>！
            必須先完成小問答先可以解鎖新年大獎轉盤！
          </p>

          <div
            style={{
              width: '100%',
              background: '#FFF7ED',
              border: '1.5px solid #FDBA74',
              borderRadius: 14,
              padding: '12px 14px',
              textAlign: 'left',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}
          >
            <AlertTriangle
              size={20}
              color="#EA580C"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <p style={{ fontSize: '0.88rem', lineHeight: 1.5, color: '#9A3412' }}>
              <strong>遊戲規則警告：</strong>
              如果問答比賽入面<strong>有任何一題答錯</strong>，就要先進入
              <strong>「小懲罰兌換券」</strong>抽獎環節！不過唔使驚，
              <strong>無論答錯幾多題，懲罰都只會抽一次</strong>，抽完就可以繼續抽大獎！
            </p>
          </div>

          <button
            type="button"
            className="primary-btn"
            style={{ width: '100%', marginTop: 4 }}
            onClick={onStartQuiz}
          >
            <span>📝</span>
            <span>接受挑戰！開始小問答比賽</span>
          </button>
        </div>
      </div>
    </div>
  );
}
