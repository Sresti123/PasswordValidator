// Style your elements here
import styled from 'styled-components'

export const PasswordValidatorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8fafc;
  padding: 20px;
`

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 10px;
  font-family:Roboto;
`

export const Description = styled.p`
  font-size: 16px;
  color: #475569;
  margin-bottom: 20px;
  text-align: center;
`

export const PasswordInput = styled.input`
  width: 280px;
  padding: 12px 15px;
  font-size: 15px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  outline: none;
  margin-bottom: 12px;
  transition: all 0.3s ease-in-out;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0px 0px 5px rgba(59, 130, 246, 0.5);
  }
`

export const ErrorMessageDesc = styled.p`
  font-size: 14px;
  color: #ef4444;
  margin-top: 6px;
  font-weight: 500;
`
