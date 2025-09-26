import styled from 'styled-components'

export const Button = styled.button`
  background-color: ${props => (props.selected ? '#db1c48' : 'transparent')};
  border: ${props => (props.selected ? '0' : '1px solid #db1c48')};
  color: ${props => (props.selected ? '#ffffff' : '#db1c48')};
`

export const Container = styled.div``
