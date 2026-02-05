import { notification1 } from "../assets";
 

const Notification = ({
  className,
  title,
 
  time = "1m ago",
}) => {
  const notificationImages = [
    "/persons/1.png",
    "/persons/2.png",
    "/persons/3.png",
  ];
  return (
    <div
      className={`${
        className || ""
      } flex items-center p-4 pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5 hover:bg-n-8/60 transition-colors group`}
    >
      <div className="relative">
        <img
          src={notification1}
          width={62}
          height={62}
          alt="notification"
          loading="lazy"
          className="rounded-xl object-cover"
        />
      </div>

      <div className="flex-1">
        <p className="mb-1 font-semibold text-base group-hover:text-color-1 transition-colors">
          {title}
        </p>

        <div className="flex items-center justify-between">
          <ul className="flex -m-0.5">
            {notificationImages.map((item, index) => (
              <li
                key={index}
                className="flex w-6 h-6 border-2 border-n-12 rounded-full overflow-hidden -ml-1 first:ml-0 transition-transform hover:scale-110 hover:z-10"
                style={{ zIndex: notificationImages.length - index }}
              >
                <img
                  src={item}
                  className="w-full"
                  width={20}
                  height={20}
                  alt="User"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
          <div className="body-2 text-n-13 flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-color-1 mr-1.5"></span>
            {time}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
