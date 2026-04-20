export const Card = ({ children }: React.PropsWithChildren) => {
    return (
    <div className="card">
        <section>{children}</section>
    </div>
    )
}