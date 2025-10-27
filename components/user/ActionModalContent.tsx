import { formatDateTime } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import { Subscription } from "@/models/subscription";
import { servicePlaceholderUrl } from "@/constants";

const ImageThumbnail = ({ subscription }: { subscription: Subscription }) => (
  <div className="file-details-thumbnail">
    <Image
      src={subscription.service.icon ?? servicePlaceholderUrl}
      alt={subscription.service.name}
      width={100}
      height={100}
      className="size-8 object-contain"
    />
    <div className="flex flex-col">
      <p className="subtitle-2 mb-1">{subscription.service.name}</p>
      <p className="caption line-clamp-1 text-light-200">
        Provider: {subscription.service.provider}
      </p>
    </div>
  </div>
);

const DetailRow = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex">
    <p className="file-details-label text-left">{label}</p>
    <p className="file-details-value text-left">{value}</p>
  </div>
);

export const SubscriptionDetails = ({ subscription }: { subscription: Subscription }) => {
  return (
    <>
      <ImageThumbnail subscription={subscription} />
      <div className="space-y-4 px-2 pt-2">
        <DetailRow label="Status:" value={subscription.status} />
        <DetailRow label="Duration:" value={`${formatDateTime(subscription.start_date)} - ${formatDateTime(subscription.end_date)}`} />
        <DetailRow label="Plan:" value={subscription.plan} />
        <DetailRow label="Notes:" value={subscription.notes} />
      </div>
    </>
  );
};
