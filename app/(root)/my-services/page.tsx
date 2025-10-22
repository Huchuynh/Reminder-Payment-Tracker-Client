import React from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { DataTable } from '@/components/shared/DataTable'

const MyServices = () => {
    return (
        <div className="page-container">
            <section className="w-full">
                <div className='flex items-center justify-between mb-8'>
                    <h1 className="h1 capitalize">My Services</h1>
                    <Button type="button" className="uploader-button">
                        <Image
                            src="/assets/icons/add.svg"
                            alt="Add Icon"
                            width={24}
                            height={24}
                        />
                        <p>New Service</p>
                    </Button>
                </div>

                <div className="flex items-center flex-wrap gap-4 mb-6">
                    <div className="search">
                        <div className="search-input-wrapper">

                            <Input
                                // value={query}
                                placeholder="Search..."
                                className="search-input"
                            // onChange={(e) => setQuery(e.target.value)}
                            />

                        </div>

                    </div>
                    <Button className='search-button'>
                        <Image
                            src="/assets/icons/search.svg"
                            alt="Search"
                            width={24}
                            height={24}
                        />
                    </Button>
                </div>

                <div className="mt-7 w-full overflow-hidden">
                    <div className={`transition-opacity duration-300`}>
                        <DataTable
                            columns={[]}
                            data={[]}
                        />
                    </div>

                    {/* <Pagination
                        currentPage={servicesData?.meta.current_page}
                        lastPage={servicesData?.meta.last_page}
                        onPageChange={handlePageChange}
                    /> */}

                </div>
            </section>
        </div>
    )
}

export default MyServices