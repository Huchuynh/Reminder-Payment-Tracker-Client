"use client";

import React, { useState } from "react";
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
import { formatDateString } from "@/lib/utils";
import toast from "react-hot-toast";
import { paySubscription } from "@/hooks/subscription/usePaySubscription";

const ActionDropdown = ({ subscription }: { subscription: Subscription }) => {
  const path = usePathname();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [action, setAction] = useState<ActionType | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [renewalDate, setRenewalDate] = useState<Date>(new Date());

  const closeAllModels = () => {
    setIsModalOpen(false);
    setIsDropdownOpen(false);
    setAction(null);
  };

  const handleAction = async () => {
    if (!action) return;
    setIsLoading(true);

    const actions = {
      renew: () => renewSubscription(subscription.id, formatDateString(renewalDate)),
      unsubscribe: () => unsubscribe(subscription.id),
      pay: () => paySubscription(subscription.id),
    };

    try {
      const response = await actions[action.value as keyof typeof actions]();

      toast.success(response.message)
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
              <DateTimePicker date={renewalDate} onPickerChange={setRenewalDate} />
            </div>
          )}
          {[DropdownAction.UNSUBSCRIBE, DropdownAction.PAY].includes(value as DropdownAction) && (
            <DialogDescription className="delete-confirmation">
              Are you sure you want to {value} {" "}
              <span className="delete-file-name">{subscription.service.name}</span>?
            </DialogDescription>
          )}
          {value === DropdownAction.DETAILS && <SubscriptionDetails subscription={subscription} />}
        </DialogHeader>
        {[DropdownAction.UNSUBSCRIBE, DropdownAction.RENEW, DropdownAction.PAY].includes(value as DropdownAction) && (
          <DialogFooter className="flex flex-col gap-3 md:flex-row">
            <Button onClick={closeAllModels} className="modal-cancel-button" disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleAction} disabled={isLoading} className="modal-submit-button">
              <p className="capitalize">{value}</p>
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
            const disabled =
              subscription.status === SubscriptionStatus.CANCELED &&
              actionItem.value !== DropdownAction.DETAILS;

            return <DropdownMenuItem
              key={actionItem.value}
              className="shad-dropdown-item"
              disabled={disabled}
              onClick={() => {
                setAction(actionItem);

                if ([DropdownAction.UNSUBSCRIBE, DropdownAction.RENEW, DropdownAction.DETAILS, DropdownAction.PAY].includes(actionItem.value as DropdownAction)) {
                  setIsModalOpen(true);
                } else {
                  router.push(`${path}/${subscription.id}`);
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
