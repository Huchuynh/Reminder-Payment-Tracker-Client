"use client";

import React, { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { actionsDropdownItems, DropdownAction } from "@/constants";
import { Button } from "../ui/button";
import { usePathname, useRouter } from "next/navigation";
import { SubscriptionDetails } from "./ActionModalContent";
import { Subscription, SubscriptionStatus } from "@/models/subscription";
import { deleteService } from "@/hooks/service/useDeleteService";
import { DateTimePicker } from "./DateTimePicker";
import { Label } from "../ui/label";
import { renewSubscription } from "@/hooks/subscription/useRenewSubscription";
import { unsubscribe } from "@/hooks/subscription/useUnsubscribe";
import { formatCurrency, formatDateString } from "@/lib/utils";
import toast from "react-hot-toast";
import { markAsPaidSubscription } from "@/hooks/subscription/useMarkAsPaidSubscription";
import { addDays } from "date-fns";
import SubscriptionHistory from "./SubscriptionHistory";
import { momoApi } from "@/api/momo";
import FormattedDateTime from "./FormattedDateTime";

const isDisplayAction = (action: DropdownAction, status: SubscriptionStatus, isBase: boolean) => {
  switch (action) {
    case DropdownAction.EDIT:
      return ![SubscriptionStatus.CANCELED, SubscriptionStatus.PAID].includes(status);
    case DropdownAction.HISTORY:
      return true;
    case DropdownAction.DETAILS:
      return true;
    case DropdownAction.RENEW:
      return isBase && status !== SubscriptionStatus.CANCELED;
    case DropdownAction.UNSUBSCRIBE:
      return ![SubscriptionStatus.CANCELED, SubscriptionStatus.PAID].includes(status);
    case DropdownAction.MARK_AS_PAID:
      return [SubscriptionStatus.EXPIRED, SubscriptionStatus.EXPIRING].includes(status) && !isBase;
    default:
      return true;
  }
};

const ActionDropdown = ({ subscription }: { subscription: Subscription }) => {
  const path = usePathname();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [action, setAction] = useState<ActionType | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const now = new Date();
  const endDate = new Date(subscription.end_date);

  const defaultDate = useMemo(() => {
    return endDate > now ? addDays(endDate, 1) : addDays(now, 1);
  }, [endDate]);
  const [renewalDate, setRenewalDate] = useState<Date>(defaultDate);

  const closeAllModels = () => {
    setIsModalOpen(false);
    setIsDropdownOpen(false);
    setAction(null);
  };

  const handleRenew = async () => {
    try {
      const response = await momoApi.createPayment({
        subscription_id: subscription.id,
        amount: subscription.price,
        renewal_date: formatDateString(renewalDate),
      });

      router.push(response.data);
    } catch (error: any) {
      console.log(error);
      toast.error(error || 'Failed to initiate Momo payment. Please try again.');
    }
  };

  const handleAction = async () => {
    if (!action) return;
    setIsLoading(true);

    const actions = {
      renew: () => handleRenew(),
      unsubscribe: () => unsubscribe(subscription.id),
      markAsPaid: () => markAsPaidSubscription(subscription.id),
    };

    try {
      const response = await actions[action.value as keyof typeof actions]();

      toast.success(response?.message ?? `${action.label} completed successfully.`);
      closeAllModels();
    } catch (error: any) {
      console.error("Action failed:", error);
      toast.error(error?.message || 'Failed to renew service. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };



  const renderDialogContent = () => {
    if (!action) return null;

    const { value, label } = action;
    return (
      <DialogContent className="shad-dialog button">
        <DialogHeader className="flex flex-col gap-3">
          <DialogTitle className="text-center text-light-100">
            {label}
          </DialogTitle>

          {value === DropdownAction.RENEW && (
            <div className="flex flex-col gap-4">
              <Label>Renewal Date</Label>
              <DateTimePicker date={renewalDate} onPickerChange={setRenewalDate} minDate={defaultDate} />
              <Label>Price</Label>
              <p className="body-1 text-dark-200">{formatCurrency(subscription.price)} VND</p>
            </div>
          )}
          {[DropdownAction.UNSUBSCRIBE, DropdownAction.MARK_AS_PAID].includes(value as DropdownAction) && (
            <DialogDescription className="delete-confirmation">
              Are you sure you want to {label} {" "}
              <span className="delete-file-name">{subscription.service.name}</span>?
            </DialogDescription>
          )}
          {value === DropdownAction.DETAILS && <SubscriptionDetails subscription={subscription} />}
          {value === DropdownAction.HISTORY && <SubscriptionHistory subscriptionId={subscription.id} />}
        </DialogHeader>
        {[DropdownAction.UNSUBSCRIBE, DropdownAction.RENEW, DropdownAction.MARK_AS_PAID].includes(value as DropdownAction) && (
          <DialogFooter className="flex flex-col gap-3 md:flex-row">
            <Button onClick={closeAllModels} className="modal-cancel-button" disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleAction} disabled={isLoading} className="modal-submit-button">
              <p className="capitalize">{label}</p>
              {isLoading && (
                <Image
                  src="/assets/icons/loader.svg"
                  alt="loading"
                  width={24}
                  height={24}
                  className="animate-spin"
                />
              )}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    );
  };
  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <DropdownMenuTrigger className="shad-no-focus">
          <Image
            src="/assets/icons/dots.svg"
            alt="dots"
            width={34}
            height={34}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel className="max-w-[200px] truncate">
            {subscription.service.name}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {actionsDropdownItems.map((actionItem) => {
            const isDisplay = isDisplayAction(actionItem.value as DropdownAction, subscription.status, subscription.service.is_base);

            return isDisplay && <DropdownMenuItem
              key={actionItem.value}
              className="shad-dropdown-item"
              onClick={() => {
                setAction(actionItem);
                if (DropdownAction.EDIT === actionItem.value) {
                  router.push(`${path}/${subscription.id}`);
                } else {
                  setIsModalOpen(true);
                }
              }}
            >

              <div className="flex items-center gap-2">
                <Image
                  src={actionItem.icon}
                  alt={actionItem.label}
                  width={30}
                  height={30}
                />
                {actionItem.label}
              </div>

            </DropdownMenuItem>
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {renderDialogContent()}
    </Dialog>
  );
};

export default ActionDropdown;
