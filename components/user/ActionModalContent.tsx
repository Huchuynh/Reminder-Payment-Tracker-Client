import { formatCurrency, formatDateTime } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import { Subscription } from "@/models/subscription";
import { servicePlaceholderUrl } from "@/constants";
import { Service } from "@/models/service";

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

const DetailRow = ({ label, value }: { label: string; value: string | null }) => (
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
        <DetailRow label="Price:" value={formatCurrency(subscription.price)} />
        <DetailRow label="Notes:" value={subscription.notes} />
      </div>
    </>
  );
};

export const TemplateServiceDetails = ({ service, subscription }: { service: Service; subscription: any }) => {
  return (
    <>
      <div className="file-details-thumbnail">
        <Image
          src={service.icon ?? servicePlaceholderUrl}
          alt={service.name}
          width={100}
          height={100}
          className="size-8 object-contain"
        />
        <div className="flex flex-col">
          <p className="subtitle-2 mb-1">{service.name}</p>
          <p className="caption line-clamp-1 text-light-200">
            Provider: {service.provider}
          </p>
        </div>
      </div>
      <div className="space-y-4 px-2 pt-2">
        <DetailRow label="Subscription ID:" value={subscription.subscription_id} />
        <DetailRow label="Customer name:" value={subscription.customer_name} />
        <DetailRow label="Start date:" value={formatDateTime(subscription.start_date)} />
        <DetailRow label="End date:" value={formatDateTime(subscription.end_date)} />
        <DetailRow label="Status:" value={subscription.status} />
        <DetailRow label="Plan:" value={subscription.plan} />
        <DetailRow label="Price:" value={formatCurrency(subscription.price)} />
      </div>
    </>
  );
};


