export const Welcome = ({ name }: {name: string} ) => {
    return <h1>Hello, {name}!</h1>
}

type TestProps = {component: string}

export const Test = ({component}: TestProps) => {
    return <h1>Test, {component}</h1>
}
