import './ExampleComponent.css'

interface ExampleComponentProps {
    title: string
    description?: string
}

function ExampleComponent({ title, description }: ExampleComponentProps) {
    return (
        <div className="example-component">
            <h2>{title}</h2>
            {description && <p>{description}</p>}
        </div>
    )
}

export default ExampleComponent
