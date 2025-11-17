'use client';

import Loading from '@/components/shared/Loading';
import CustomSubscriptionForm from '@/components/user/CustomSubscriptionForm';
import { getCurrentUser } from '@/hooks/auth/useGetCurrentUser';
import { getSubscription } from '@/hooks/subscription/useGetSubscriptionById';
import { useParams } from 'next/navigation';
import React from 'react'

const UpdateMyService = () => {
    const { id } = useParams();
    const { data: serviceData, isLoading: isServiceDataLoading, mutate } = getSubscription(Number(id));
    const { currentUser, isLoading: isAuthLoading } = getCurrentUser();

    if (isAuthLoading || isServiceDataLoading) return <Loading message="Loading..." size="lg" />

    return <div>
        <h1 className="form-title mb-5">
            Update Service
        </h1>
        <CustomSubscriptionForm initialData={serviceData.data} currentUser={currentUser} mutate={mutate} />
    </div>
}

export default UpdateMyService