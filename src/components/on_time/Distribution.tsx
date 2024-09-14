
const Distribuction = () => {
    return (
        <div className="distribution__wrapper">
            <div className="distribution__wrapper__steps" style={{ display: 'flex', alignItems: 'center' }}>

                <div className="general-button">
                    <i className="fa-solid fa-clipboard-list"></i>
                </div>
                <div className="general-button">
                    <i className="fa-solid fa-vial-circle-check"></i>
                </div>
                <div className="general-button">
                    <i className="fa-solid fa-circle-check"></i>
                </div>
                <div className="general-button" >
                    <i className="fa-solid fa-cart-arrow-down"></i>
                </div>
            </div>
        </div >

    );
}

export default Distribuction;