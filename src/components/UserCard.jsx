import {Card, Avatar, Tag, Divider} from "antd"

const UserCard = ({name, age, city, active, img}) => {
    if (!active) {
        return null
    }
  return (
    <Card className="UserCardClass" 
        style={{
            display: "flex",
            gap: "15px",
    }}
        cover={
        <img
            draggable={false}
            alt="user"
            src={img}
            />
        }
    >
        <Card.Meta 
            title={name}
            description={
                <div>
                    <p>{age}</p>
                    <p>{city}</p>
                    <Tag color={active ? "green" : "red"}>{active ? "Active" : "Inactive"}</Tag>
                </div>
            }
        />
        
    </Card>
  )
}

export default UserCard