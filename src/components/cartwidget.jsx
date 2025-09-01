import { BsCart4 } from "react-icons/bs";

const CartWidget = () => {
    return (
        <div>
            <BsCart4 size={24} style={{ filter: "invert(1)" }} />
            <span style={{ color: 'red' }}>3</span>
        </div>
    );
};

export default CartWidget;
