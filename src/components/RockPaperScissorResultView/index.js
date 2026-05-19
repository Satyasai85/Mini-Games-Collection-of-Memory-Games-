import './index.css'
import choicesList from '../../resources/choicesList'

const RockPaperScissorResultView = props => {
  const {score, result, userChoice, gameChoice, onClickPlayAgain} = props

  const userChoiceObj = choicesList.find(choice => choice.id === userChoice)

  const gameChoiceObj = choicesList.find(choice => choice.id === gameChoice)

  let gameStatusImage = ''
  let gameStatusImageAlt = ''

  let gameStatusEmoji = ''
  let gameStatusEmojiAlt = ''

  if (result === 'WON') {
    gameStatusImage =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743693201/Group_7618_jersbj.png'

    gameStatusImageAlt = 'won emoji'

    gameStatusEmoji =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743695329/Emoji_uplfnz.png'

    gameStatusEmojiAlt = 'Smiling face with star eyes'
  } else if (result === 'LOSE') {
    gameStatusImage =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743695058/Group_7618_copy_zdnblz.png'

    gameStatusImageAlt = 'lose emoji'

    gameStatusEmoji =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743695430/Emoji_2_otop5k.png'

    gameStatusEmojiAlt = 'Frowning face'
  } else {
    gameStatusImage =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743693402/Group_7618_1_mshibv.png'

    gameStatusImageAlt = 'draw emoji'

    gameStatusEmoji =
      'https://res.cloudinary.com/dzbvm25qt/image/upload/v1743695376/Emoji_1_sn7vw2.png'

    gameStatusEmojiAlt = 'Face without mouth'
  }

  return (
    <div className="rps-result-view-container">
      <h1 className="rps-result-view-heading">Rock Paper Scissor</h1>

      <h1 className="rps-result-view-heading">Rock Paper Scissor</h1>

      <div className="rps-score-container">
        <p>Score</p>

        <p>{score}</p>
      </div>

      <div className="rps-user-choices-container">
        <div className="rps-user-choice">
          <h2 className="player-name">You</h2>

          <img
            className="rps-user-choice-img"
            src={userChoiceObj.imageUrl}
            alt={userChoiceObj.id}
          />
        </div>

        <div className="rps-user-choices-result-container">
          <img
            className="game-status-image"
            src={gameStatusImage}
            alt={gameStatusImageAlt}
          />

          <img
            className="rps-game-status-emoji"
            src={gameStatusEmoji}
            alt={gameStatusEmojiAlt}
          />

          {result === 'WON' && <p className="rps-user-resut">YOU WON</p>}

          {result === 'DRAW' && <p className="rps-user-resut">IT IS DRAW</p>}

          {result === 'LOSE' && <p className="rps-user-resut">YOU LOSE</p>}

          <button
            type="button"
            className="rps-play-again-button"
            onClick={onClickPlayAgain}
          >
            Play Again
          </button>
        </div>

        <div className="rps-user-choice">
          <h2 className="player-name">Opponent</h2>

          <img
            className="rps-user-choice-img"
            src={gameChoiceObj.imageUrl}
            alt={gameChoiceObj.id}
          />
        </div>
      </div>
    </div>
  )
}

export default RockPaperScissorResultView
