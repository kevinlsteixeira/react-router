import { useParams } from "react-router"

export function Detais () {
    const { id } = useParams()

    return (
        <div>
            <h1>Detalhes</h1>

            <span>
                ID do produto: <strong>{id}</strong>
            </span>
        </div>
    )
}