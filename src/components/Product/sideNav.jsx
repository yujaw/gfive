import { Fragment, useEffect } from 'react'
import { Slider, Checkbox } from '@mui/material'
import useFilter from '../../hooks/useFilter'
import formatCurrency from '../../utilities/formatCurrency'

const Sidenav = ({ brands, categories }) => {
    const { toggleChip, chip, priceFilter, setPriceFilter, toggleCategory, category } = useFilter()

    const handleChange = (event, newValue) => {
        setPriceFilter({
            min: newValue[0],
            max: newValue[1]
        })
    }

    useEffect(() => {
        localStorage.setItem('priceFilter', JSON.stringify(priceFilter))
    }, [priceFilter])

    return (
        <Fragment>
            <nav className="sidenav">
                <div className="component">
                    <div className="sub_title">Brands</div>
                    <div className="cont">
                        {
                            brands?.map((item) => {
                                return (
                                    <button className="items">
                                        <Checkbox sx={{ '& .MuiSvgIcon-root': { fontSize: 16 } }} onClick={() => toggleChip(`${item}`)} disableRipple checked={chip.includes(`${item}`) ? true : false} />
                                        {`${item}`}
                                    </button>
                                )
                            })
                        }
                    </div>
                </div>
                <div className="component">
                    <div className="sub_title">Price</div>
                    <div className="slider_container">
                        <Slider
                            className='slider'
                            size='sm'
                            variant='soft'
                            value={[priceFilter.min, priceFilter.max]}
                            min={1000}
                            step={1000}
                            max={500000}
                            onChange={handleChange}
                            valueLabelDisplay='off'
                            aria-labelledby="range-slider"
                        />
                    </div>
                    <div className="desc">
                        {
                            formatCurrency(priceFilter.min)
                        }
                        -
                        {
                            formatCurrency(priceFilter.max)
                        }
                    </div>
                </div>
                <div className="component">
                    <div className="sub_title">Category</div>
                    <div className="cont">
                        {
                            categories?.map((item) => {
                                return (
                                    <button className="items">
                                        <Checkbox sx={{ '& .MuiSvgIcon-root': { fontSize: 16 } }} onClick={() => toggleCategory(`${item}`)} disableRipple checked={category.includes(`${item}`) ? true : false} />
                                        {`${item}`}
                                    </button>
                                )
                            })
                        }
                    </div>
                </div>
            </nav>
        </Fragment>
    )
}

export default Sidenav