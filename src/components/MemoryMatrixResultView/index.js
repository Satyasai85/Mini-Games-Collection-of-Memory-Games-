import {Line} from 'rc-progress'

import './index.css'

const MemoryMatrixResultView = props => {
  const {level, maxLevel, onClickPlayAgain} = props

  const displayLevel = level - 1

  const progressPercentage = (displayLevel / maxLevel) * 100

  return (
    <div className="mm-result-view-bg">
      <div className="progrssbar-emojis-container">
        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000742/05_Pokerface_xnvjfb.png"
          alt="neutral face"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000801/07_Grimmace_n4lx7r.png"
          alt="grimacing face"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000716/01_Smile_wuwllh.png"
          alt="slightly smiling face"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000762/03_Optimistic_wzbf7s.png"
          alt="grinning face with big eyes"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000826/04_Grin_rmlxkc.png"
          alt="grinning face with smiling eyes"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000848/05_Laugh_qatkkp.png"
          alt="beaming face with smiling eyes"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000870/02_Happy_fciroi.png"
          alt="grinning face"
        />

        <img
          src="https://res.cloudinary.com/dv6ikqksk/image/upload/v1711000891/02_Like_a_boss_cjrvqq.png"
          alt="smiling face with sunglasses"
        />
      </div>

      <Line percent={progressPercentage} strokeWidth="4" trailWidth="4" />

      <div className="levels-container">
        <p>Level 1</p>

        <p>Level 5</p>

        <p>Level 10</p>

        <p>Level 15</p>
      </div>

      <h1>Congratulations</h1>

      <h1>You have reached level {displayLevel}</h1>

      <button type="button" onClick={onClickPlayAgain}>
        Play Again
      </button>
    </div>
  )
}

export default MemoryMatrixResultView
