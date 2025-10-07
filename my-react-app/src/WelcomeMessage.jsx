import React, {Component} from 'react'

class WelcomeMessage extends Component {
    render(){
        const {username, message} = this.props
        return (
            <div>
                <style>
                    {`
                    .welcome{
                     font-size: 20px;
                     color: #007bff;
                     margin: 10px 0;
                    }
                    `}
                </style>
                <div className='welcome'>
                    {message}, {username}!
                </div>

            </div>
        );
    }
}

WelcomeMessage.defaultProps = {
  message: "Hello",
};

export default WelcomeMessage;