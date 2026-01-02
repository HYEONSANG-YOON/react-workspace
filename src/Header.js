function Header( props ){
    console.log ( props )
    return <h3>Header<br></br>
        props.test : {props.test}<br></br>
        props.number : {props.number}<br></br>
    </h3>
}
export default Header;