const UserCards = ({users}) => {
  return (
    <>
    <section>
        {users.map((user, index)=>(
            <div className="p-5 bg-emerald-400" key={index}>
                <h5>{user.name}</h5>
                <h5>{user.email}</h5>
                <h5>{user.password}</h5>
            </div>
        ))}
    </section>
    </>
  )
}

export default UserCards;