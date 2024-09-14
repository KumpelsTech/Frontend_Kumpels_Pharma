import MessagesManagement from "../../../components/on_time/MessagesManagement";

const Dispensation = () => {

    const exampleMessages = [
        "Mensaje de prueba 1",
        "Mensaje de prueba 2",
        "Mensaje de prueba 3"
    ];

    return (
        <div className='dispensation__wrapper'>
            <section className="dispensation__wrapper__steps">
                <div className="steps-container">
                    <div className="steps-container__btn__status">
                        <i className="fa-solid fa-clipboard"></i>
                    </div>
                    <span>Predespacho</span>
                </div>
                <div className="steps-container">
                    <div className="steps-container__btn__status">
                        <i className="fa-solid fa-vial-circle-check"></i>
                    </div>
                    <span>Alistamiento</span>
                </div>

                <div className="steps-container">
                    <div className="steps-container__btn__status">
                        <i className="fa-solid fa-circle-check"></i>
                    </div>
                    <span>Validacion</span>
                </div>
            </section>
            <section className="dispensation__wrapper__messages">
                <MessagesManagement initialMessages={exampleMessages} />
            </section>
        </div>
    );
};

export default Dispensation;
