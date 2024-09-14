import MessagesManagement from "../../../components/on_time/MessagesManagement"

const delivery = () => {
    
    const exampleMessages = [
        "Mensaje de prueba 1",
        "Mensaje de prueba 2",
        "Mensaje de prueba 3"
    ];

    return (
        <div className='dispensation__wrapper'>

            <div className="dispensation__wrapper__steps">
                <div className="steps-container" >
                    <div className="steps-container__btn__status" >
                        <i className="fa-solid fa-right-from-bracket"></i>
                    </div>
                    <span>Salida de farmacia</span>
                </div>

                <div className="steps-container">
                    <div className="steps-container__btn__status" >
                        <i className="fa-solid fa-hospital-user"></i>

                    </div>
                    <span>Llegada a piso</span>
                </div>

                <div className="steps-container" >
                    <div className="steps-container__btn__status" >
                        <i className="fa-solid fa-right-to-bracket"></i>
                    </div>
                    <span>Recepción enfermería</span>
                </div>
            </div>
            <section className="dispensation__wrapper__messages">
                <MessagesManagement initialMessages={exampleMessages} />
            </section>
        </div>
    )
}

export default delivery