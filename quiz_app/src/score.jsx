import { useParams } from "react-router-dom"


export const Scorepage = () => {
    const {sc}=useParams()
    return (
        <div className="Fdiv">
            <h1>
                YOU ARE SCORED  {sc}
            </h1>
        </div>
    )
}