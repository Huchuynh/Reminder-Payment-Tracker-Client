'use client';

import SubscriptionForm from '@/components/user/SubscriptionForm'
import { useSubscription } from '@/hooks/subscription/useSubscription';
import React from 'react'

const UpdateMyService = () => {
    const { getSubscription } = useSubscription();

    return <SubscriptionForm />
}

export default UpdateMyService