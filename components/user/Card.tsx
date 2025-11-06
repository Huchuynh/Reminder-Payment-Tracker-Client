import { getSubscriptionStatusColor } from "@/lib/utils";
import FormattedDateTime from "./FormattedDateTime";
import ActionDropdown from "./ActionDropdown";
import { Subscription, SubscriptionStatus } from "@/models/subscription";
import Image from "next/image";
import { servicePlaceholderUrl } from "@/constants";
import { Badge } from "../ui/badge";

const Card = ({ subscription }: { subscription: Subscription }) => {
  return (
    <div className="file-card">
      <div className="flex justify-between">
        <Image
          src={subscription.service.icon ?? servicePlaceholderUrl}
          alt={subscription.service.name}
          width={100}
          height={100}
          className="size-8 object-contain"
        />

        <div className="flex flex-col items-end justify-between">
          <ActionDropdown subscription={subscription} />
        </div>
      </div>

      <div className="file-card-details">
        <div className="flex justify-between">
          <p className="subtitle-2 line-clamp-1">{subscription.service.name}</p>
          <Badge
            variant="secondary"
            className={getSubscriptionStatusColor(subscription.status as SubscriptionStatus) + " hover:" + getSubscriptionStatusColor(subscription.status as SubscriptionStatus)}
          >
            {subscription.status}
          </Badge>
        </div>

        <div className='flex flex-row'>
          <FormattedDateTime date={subscription.start_date} className="body-2 text-light-100" />
          <span className='mx-2'>-</span>
          <FormattedDateTime date={subscription.end_date} className="body-2 text-light-100" />
        </div>


        <p className="caption line-clamp-1 text-light-200">
          Provider: {subscription.service.provider}
        </p>
      </div>
    </div>
  );
};
export default Card;
