// Write your code here
import {useState} from 'react'

import {
  PasswordValidatorContainer,
  Description,
  Title,
  PasswordInput,
  ErrorMessageDesc,
} from './styledComponents'

const PasswordValidator = () => {
  const [userPassword, setUserPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState(
    'Your password must be at least 8 characters',
  )

  const onChangePassword = event => {
    setUserPassword(event.target.value)
    if (userPassword.length >= 8) {
      setErrorMsg('')
    }
    if(userPassword.length < 8){
        setErrorMsg( 'Your password must be at least 8 characters')
    }
  }

  return (
    <PasswordValidatorContainer>
      <Title>Password Validator</Title>
      <Description>Check how strong and secure is your password</Description>
      <PasswordInput
        type="password"
        onChange={onChangePassword}
        value={userPassword}
      />
      <ErrorMessageDesc>{errorMsg}</ErrorMessageDesc>
    </PasswordValidatorContainer>
  )
}

export default PasswordValidator
