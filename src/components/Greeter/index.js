import {Component} from 'react'

import './index.css'
import {Button} from './styledComponents'

class Greeter extends Component {
  constructor(props) {
    super(props)
    this.state = {
      selectedLanguageId: props.languageGreetingsList[0].id,
      languageGreetingsList: props.languageGreetingsList,
    }
  }

  onClickLanguageButton = event =>
    this.setState({selectedLanguageId: event.target.value})

  renderButtons = () => {
    const {languageGreetingsList, selectedLanguageId} = this.state
    return languageGreetingsList.map(eachGreet => (
      <li key={eachGreet.id}>
        {/* <button type="button" onClick={this.onClickLanguageButton}>
          {eachGreet.buttonText}
        </button> */}
        <Button
          selected={selectedLanguageId === eachGreet.id}
          type="button"
          onClick={this.onClickLanguageButton}
          value={eachGreet.id}
          className="button"
        >
          {eachGreet.buttonText}
        </Button>
      </li>
    ))
  }

  renderGreetings = () => {
    const {selectedLanguageId, languageGreetingsList} = this.state
    // const {languageGreetingsList} = this.props
    const selectedLanguageGreetingObj = languageGreetingsList.find(
      eachGreet => eachGreet.id === selectedLanguageId,
    )

    if (!selectedLanguageGreetingObj) {
      return null
    }

    return (
      <img
        src={selectedLanguageGreetingObj.imageUrl}
        alt={selectedLanguageGreetingObj.imageAltText}
        className="greet-image"
      />
    )
  }

  render() {
    return (
      <div className="bg-container">
        <div className="inner-container">
          <h1 className="main-heading">Multilingual Greetings</h1>
          <ul className="buttons-container">{this.renderButtons()}</ul>
          <div className="greeting-container">{this.renderGreetings()}</div>
        </div>
      </div>
    )
  }
}

export default Greeter
