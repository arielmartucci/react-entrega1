const Button = (props)=>{
    const styleObj={
        backgroundColor: props.color,
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    }
    return(
        <button onClick={props.clickHandler} style={styleObj}>
            {props.text}
        </button>
    )
}

export default Button