// Write your code here
import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'
import {format} from 'date-fns'
import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {
    AppointmentListState: [],
    starredOnly: false,
    title: '',
    date: '',
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state
    const appointmentTitle = title.trim()
    if (!appointmentTitle || !date) return
    const newRecord = {
      id: uuidv4(),
      title: appointmentTitle,
      date: format(new Date(date + 'T00:00:00'), 'dd MMMM yyyy, EEEE'),
      isStar: false,
    }
    this.setState(prevState => ({
      AppointmentListState: [...prevState.AppointmentListState, newRecord],
      title: '',
      date: '',
    }))
  }

  onChangetoFav = () => {
    this.setState(prevState => ({starredOnly: !prevState.starredOnly}))
  }

  onChangetitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeDate = event => {
    this.setState({date: event.target.value})
  }

  toggleIsFavorite = id => {
    this.setState(prevState => ({
      AppointmentListState: prevState.AppointmentListState.map(eachContact => {
        if (id === eachContact.id) {
          return {...eachContact, isStar: !eachContact.isStar}
        }
        return eachContact
      }),
    }))
  }

  render() {
    const {AppointmentListState, title, date, starredOnly} = this.state
    const appointments = starredOnly
      ? AppointmentListState.filter(item => item.isStar)
      : AppointmentListState

    return (
      <div className="topbg">
        <div className="card">
          <div className="cardtop">
            <div>
              <h1>Add Appointment</h1>
              <form className="inputcard" onSubmit={this.onAddAppointment}>
                <label htmlFor="titleid">Title</label>
                <input
                  id="titleid"
                  placeholder="Title"
                  required
                  value={title}
                  onChange={this.onChangetitle}
                />
                <label htmlFor="dateid">Date</label>
                <input
                  id="dateid"
                  type="date"
                  required
                  value={date}
                  onChange={this.onChangeDate}
                />
                <div>
                  <button
                    className="sdv"
                    type="submit"
                  >
                    Add
                  </button>
                </div>
              </form>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
                alt="appointments"
              />
            </div>
          </div>
          <div className="hr"> </div>
          <div className="allappointments">
            <h1>Appointments</h1>
            <button
              type="button"
              onClick={this.onChangetoFav}
              aria-pressed={starredOnly}
              className="staredbtn"
            >
              Starred
            </button>
          </div>
          <div>
            <ul className="inarow">
              {appointments.map(eachItem => (
                <AppointmentItem
                  toggleIsFavorite={this.toggleIsFavorite}
                  key={eachItem.id}
                  eachItem={eachItem}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default Appointments
